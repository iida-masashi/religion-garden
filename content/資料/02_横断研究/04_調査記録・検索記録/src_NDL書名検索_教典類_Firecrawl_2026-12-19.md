---
title: "NDLサーチ書名検索（山名大教会史ほか教典類）"
source_url: "https://ndlsearch.ndl.go.jp/api/opensearch"
retrieved_via: "Firecrawl scrape/search (api.firecrawl.dev/v2)"
retrieved_at: "2026-12-19"
note: "Firecrawl経由のテキストは原典ではない。原典URLは source_url を参照。"
evidence_level: "経由取得テキスト（原典ではない。取得経路はretrieved_via参照）"
---

<!-- evidence-level-2026-12-20 -->
> エビデンス水準: 経由取得テキスト（原典ではない。取得経路はretrieved_via参照）。（2026-12-20点検。読み方は [[00_資料の読み方_エビデンス水準]] 参照）

# NDLサーチ書名検索（山名大教会史ほか教典類）

- 原典URL: https://ndlsearch.ndl.go.jp/api/opensearch
- 取得経路: Firecrawl経由（2026-12-19）
- Firecrawl経由のテキストは原典ではない。原典は上記URLで確認すること。

---

国立国会図書館サーチ OpenSearch API（https://ndlsearch.ndl.go.jp/api/opensearch 、仕様は同館「API仕様の概要」https://ndlsearch.ndl.go.jp/help/api/specifications ）へ書名（title）で照合した結果。

| 書名 | HTTP | 結果 |
|---|---|---|
| 山名大教会史 | 200 | 1件。『天理教山名大教会史 : 初代会長入信五十周年記念』天理教山名大教会刊、1932年（昭和7年）、417, 50p。書誌ページ https://ndlsearch.ndl.go.jp/books/R100000002-I000000643211 |
| 天行居神法 | 200 | 書名検索の該当0件。該当がないことは実在しないことの証明ではない |
| ス光神示集 | 200 | 書名検索の該当0件。該当がないことは実在しないことの証明ではない |
| 出雲大社教布教綱要 | 200 | 書名検索の該当0件。該当がないことは実在しないことの証明ではない |
| 実行教教典 | 200 | 書名検索の該当0件。該当がないことは実在しないことの証明ではない |

- 照合URLの例（山名大教会史）: https://ndlsearch.ndl.go.jp/api/opensearch?cnt=10&title=%E5%B1%B1%E5%90%8D%E5%A4%A7%E6%95%99%E4%BC%9A%E5%8F%B2
- 途中でNDL側から429（Too Many Requests／同時アクセス数の上限）が返ったため、それ以降の書名照合は中止した。429で中止した書名（三五教教典・救世神教教典・救世主教聖典・想念の手引き・世界救世教事典・明主様御教え集・出雲大社教教規・神道大教教典・思親教典ほか）は未照合であり、結果を推測しない。
- 山名大教会史の応答要旨: タイトル「天理教山名大教会史 : 初代会長入信五十周年記念」、著者・出版者「天理教山名大教会」、1932年、数量「417, 50p」、書誌ID 000000643211。

