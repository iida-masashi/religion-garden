import {
  FilePath,
  FullSlug,
  isRelativeURL,
  resolveRelative,
  simplifySlug,
  slugifyFilePath,
} from "../../util/path"
import { QuartzEmitterPlugin } from "../types"
import { write } from "./helpers"
import { BuildCtx } from "../../util/ctx"
import { VFile } from "vfile"
import path from "path"
import fs from "fs"

async function* processFile(ctx: BuildCtx, file: VFile) {
  const ogSlug = simplifySlug(file.data.slug!)

  for (const aliasTarget of file.data.aliases ?? []) {
    const aliasTargetSlug = (
      isRelativeURL(aliasTarget)
        ? path.normalize(path.join(ogSlug, "..", aliasTarget))
        : aliasTarget
    ) as FullSlug

    const redirUrl = resolveRelative(aliasTargetSlug, ogSlug)
    yield write({
      ctx,
      content: `
        <!DOCTYPE html>
        <html lang="en-us">
        <head>
        <title>${ogSlug}</title>
        <link rel="canonical" href="${redirUrl}">
        <meta name="robots" content="noindex">
        <meta charset="utf-8">
        <meta http-equiv="refresh" content="0; url=${redirUrl}">
        </head>
        </html>
        `,
      slug: aliasTargetSlug,
      ext: ".html",
    })
  }
}

// 旧フォルダURLリダイレクト（2026-12-27）。
// フォルダ改名で公開URLが変わったフォルダは、ファイル単位のaliasでは
// 拾えない（フォルダページは仮想生成のため）。同期スクリプト
// （religion-vault _work/_sync_to_quartz_religion.py）が content/ 直下へ
// 書き出す old-folder-redirects.json（[{from, to}]、content相対の
// フォルダパス）を読み、各旧フォルダの index.html として通常のaliasと
// 同じ meta refresh ページを生成する。ファイルが無い場合は何もしない。
async function* processFolderRedirects(ctx: BuildCtx) {
  const redirectsPath = path.join(ctx.argv.directory, "old-folder-redirects.json")
  let redirects: { from: string; to: string }[]
  try {
    redirects = JSON.parse(await fs.promises.readFile(redirectsPath, "utf-8"))
  } catch {
    return
  }
  for (const { from, to } of redirects) {
    const fromSlug = slugifyFilePath(`${from}/index.md` as FilePath)
    const toSlug = slugifyFilePath(`${to}/index.md` as FilePath)
    const redirUrl = resolveRelative(fromSlug, simplifySlug(toSlug))
    yield write({
      ctx,
      content: `
        <!DOCTYPE html>
        <html lang="en-us">
        <head>
        <title>${simplifySlug(toSlug)}</title>
        <link rel="canonical" href="${redirUrl}">
        <meta name="robots" content="noindex">
        <meta charset="utf-8">
        <meta http-equiv="refresh" content="0; url=${redirUrl}">
        </head>
        </html>
        `,
      slug: fromSlug,
      ext: ".html",
    })
  }
}

export const AliasRedirects: QuartzEmitterPlugin = () => ({
  name: "AliasRedirects",
  async *emit(ctx, content) {
    for (const [_tree, file] of content) {
      yield* processFile(ctx, file)
    }
    yield* processFolderRedirects(ctx)
  },
  async *partialEmit(ctx, _content, _resources, changeEvents) {
    for (const changeEvent of changeEvents) {
      if (!changeEvent.file) continue
      if (changeEvent.type === "add" || changeEvent.type === "change") {
        // add new ones if this file still exists
        yield* processFile(ctx, changeEvent.file)
      }
    }
  },
})
