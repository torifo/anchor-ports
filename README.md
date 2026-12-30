# Anchor Ports - ポート番号の早見表

<!-- tech-stack:start (auto-generated) -->
<p align="center">
  <img src="https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white" alt="Astro">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
</p>
<!-- tech-stack:end -->

よく出会うポート番号 32 件を「停泊地」に見立てた早見表。何のための番号か、奪うと何が起きるか、だれに開けてよいかを 1 ページで引ける。番号か名前での絞り込みと、「使用中」「つながらない」と出たときの確かめ方もある。

**開く**: https://riumu.net/anchor-ports/

<p align="center">
  <img src="docs/images/top.webp" alt="海図のような青い画面。上に検索の欄と、外洋から自分の船までの港の海図。下に番号の一覧と、21 番の FTP の札が並ぶ" width="820">
</p>

## 技術

Astro・TypeScript・Tailwind CSS v4 の静的サイト。公開は [slate-errors の `portal/`](https://github.com/torifo/slate-errors) が、riumu.net のほかの頁とまとめて行う。以前の公開先 https://torifo.github.io/anchor-ports/ には、`main` への push で転送の頁（`moved/`）だけを置く。

## 手元で動かす

```sh
npm install
npm run dev
npm run build
npm test         # 番号の重複・一覧の抜け・絞り込みの確かめ
```

## 構成

- [src/data/ports.ts](src/data/ports.ts) — ポートの一覧。番号・用途・奪った場合の代償・危険度・入港を許す相手と、一覧の分け方。TCP・UDP は [IANA の一覧](https://www.iana.org/assignments/service-names-port-numbers/)に合わせ、登録があっても実際には使われないほうは「登録のみ」、登録と違う用途が広まった番号は「慣習で使う番号」と書く
- [src/pages/index.astro](src/pages/index.astro) — 早見表の画面と、困ったときの手引き
- [src/components/HarborChart.astro](src/components/HarborChart.astro) — 港の海図。番号の場所が「開けてよい範囲」で、札の「入港を許す相手」と合わせる
- [src/data/search.ts](src/data/search.ts) — 絞り込みの決まり
- [src/styles/global.css](src/styles/global.css) — 海図の格子・光・危険度が最大の札に付く斜線の帯の見た目
- [astro.config.mjs](astro.config.mjs) — 公開先の住所とパス

## 姉妹サイト

- [slate-errors](https://riumu.net/slate-errors/) — 放課後の黒板で、HTTP エラーを学び直す
- [prism-flags](https://torifo.github.io/prism-flags/) — 同じフラグがツールによってどう変わるかを見比べる

## ライセンス

© 2026 torifo. All rights reserved.

無断での利用・改変・再配布はできません。
