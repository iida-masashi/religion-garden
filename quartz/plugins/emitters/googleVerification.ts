import { QuartzEmitterPlugin } from "../types"
import { write } from "./helpers"
import { FullSlug } from "../../util/path"

// Serves Google Search Console's HTML file verification at the site root.
// The filename itself is the verification token issued by Search Console.
const VERIFICATION_FILES = [
  "googlea35e918cb747b6fb",
]

export const GoogleVerification: QuartzEmitterPlugin = () => ({
  name: "GoogleVerification",
  async emit(ctx) {
    const paths: string[] = []
    for (const filename of VERIFICATION_FILES) {
      paths.push(
        await write({
          ctx,
          content: `google-site-verification: ${filename}.html`,
          slug: filename as FullSlug,
          ext: ".html",
        }),
      )
    }
    return paths
  },
  async *partialEmit() {},
})
