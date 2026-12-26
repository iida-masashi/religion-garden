# レメゲトン Peterson編 ライセンス一次確認（2026-12-26）

対象: Joseph H. Peterson 編 *Lemegeton Clavicula Salomonis*（Esoteric Archives掲載のデジタル版）の第2〜5書について、和訳を公開できるか判定する。二次記述「3部はCC BY 4.0」（thehermeticum.com の Lesser Key 解説、検索抜粋）の一次確認が目的。

## 確認方法

2026-12-26に esotericarchives.com の各部ページを直接取得し（curl、HTTP 200）、冒頭の権利表示を全文検索した。取得HTMLは本フォルダに保存（lemegeton.html / goetia.html / theurgia.html / paulina.html / almadel.html / notoria.html）。エビデンス水準: 一次表示の直接確認（ページ冒頭のライセンス文言そのもの）。

## 結果

| 部 | URL | 冒頭の権利表示（原文） | CC表示 |
|---|---|---|---|
| 総論（Lemegeton） | https://esotericarchives.com/solomon/lemegeton.htm | "This digital edition by Joseph H. Peterson, Copyright © 1999. All rights reserved."（更新 2026-06-17） | なし |
| 第1書 Goetia | https://esotericarchives.com/solomon/goetia.htm | "Introduction and notes copyright © 1999; figures copyright © 2001 by Joseph H. Peterson. Transcription license CC-BY 4.0."（更新 2026-02-22） | **転写（transcription）にCC BY 4.0** |
| 第2書 Theurgia Goetia | https://esotericarchives.com/solomon/theurgia.htm | "Edited by Joseph H Peterson, copyright © 1998"（更新 2026-07-04） | **なし** |
| 第3書 Ars Paulina | https://esotericarchives.com/solomon/paulina.htm | "Introduction and notes copyright © 1999; figures copyright © 2001, 2026 by Joseph H. Peterson. Transcription license CC-BY 4.0."（更新 2026-06-30） | **転写にCC BY 4.0** |
| 第4書 Ars Almadel | https://esotericarchives.com/solomon/almadel.htm | "This digital edition by Joseph H. Peterson, Copyright © 1999. All rights reserved."（更新 2026-07-24） | **なし** |
| 第5書 Ars Notoria | https://esotericarchives.com/notoria/notoria.htm | "Introduction and notes copyright © 1986, 2009, 2026 by Joseph H. Peterson. Transcription license CC-BY 4.0."（更新 2026-06-04） | **転写にCC BY 4.0** |

## 判定

- 二次記述「3部はCC BY 4.0」は**部数としては正しいが、対象は第1・3・5書**（Goetia／Ars Paulina／Ars Notoria）である。一次表示で確認した。
- CC BY 4.0の対象は「転写（transcription）」に限られる。序論・注釈（introduction and notes）と図版（figures）は各部とも Peterson の著作権表示があり、CC対象外である。
- したがって和訳公開の可否は次のとおり（筆者判定）:
  - **第3書 Ars Paulina・第5書 Ars Notoria**: 転写本文の和訳は、CC BY 4.0の条件（出典表示：Joseph H. Peterson編転写、Esoteric Archives、ライセンスURL https://creativecommons.org/licenses/by/4.0/ 、変更の明示）を満たせば公開可。ただし Peterson の序論・注釈・図版の和訳・転載は不可（要約・書誌の範囲）。
  - **第2書 Theurgia Goetia・第4書 Ars Almadel**: CC表示がなく著作権表示のみのため、Peterson転写に基づく全文和訳の公開は不可。公開する場合は、PD底本（17世紀写本そのもの、またはPD刊本）から独自に転写・訳出するか、ローカル保持とする。専門ノートは書誌・目次・要約の範囲で作成可。
  - 第1書 Goetia は今回 Mathers訳・Crowley編1904年版（PD）を底本とするため、この判定とは別に公開可。Peterson転写（Sloane 3825）を使う場合もCC BY条件で公開可だが、底本が異なる。
- 留保: ライセンス表示は2026-12-26取得時点のページ表示による。将来表示が変わる可能性は未確認。印刷版（Weiser、2001年、©2001 Joseph H. Peterson）は本確認の対象外であり、印刷版の増補部分はCC対象に含まれないと推測されるが未確認。
- 第5書の転写底本は Robert Turner 1657年英訳とされる（同ページ序論、検索・取得HTMLで確認）。Turner訳自体はPDだが、Peterson転写の利用はCC BY条件に従うのが安全である。
