# Anchor Ports - ポート番号の早見表

<!-- tech-stack:start (auto-generated) -->
<p align="center">
  <img src="https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white" alt="Astro">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
</p>
<!-- tech-stack:end -->

主要なポート番号を「停泊地」に見立てた早見表。何のための番号か、別の用途で使うと何が起きるかを並べて引ける。

**開く**: https://riumu.net/anchor-ports/

<p align="center">
  <img src="docs/images/top.webp" alt="海図のような青い画面に、22 番の SSH・53 番の DNS・80 番の HTTP の札が、用途と奪った場合の代償つきで並ぶ" width="820">
</p>

## 技術

Astro・TypeScript・Tailwind CSS v4 の静的サイト。公開は [slate-errors の `portal/`](https://github.com/torifo/slate-errors) が、riumu.net のほかの頁とまとめて行う。以前の公開先 https://torifo.github.io/anchor-ports/ には、`main` への push で転送の頁（`moved/`）だけを置く。

## 手元で動かす

```sh
npm install
npm run dev
npm run build
```

## 構成

- [src/data/ports.ts](src/data/ports.ts) — ポートの一覧。番号・用途・奪った場合の代償・危険度。TCP・UDP は [IANA の一覧](https://www.iana.org/assignments/service-names-port-numbers/)に合わせ、登録があっても実際には使われない UDP は「登録のみ」と書く
- [src/pages/index.astro](src/pages/index.astro) — 早見表の画面
- [src/styles/global.css](src/styles/global.css) — 海図の格子・光・危険度が最大の札に付く斜線の見た目
- [astro.config.mjs](astro.config.mjs) — 公開先の住所とパス

## 姉妹サイト

- [slate-errors](https://riumu.net/slate-errors/) — 放課後の黒板で、HTTP エラーを学び直す
- [prism-flags](https://torifo.github.io/prism-flags/) — 同じフラグがツールによってどう変わるかを見比べる
