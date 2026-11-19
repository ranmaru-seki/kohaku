# 純喫茶 琥珀（ポートフォリオ用・架空サイト）

Astro製の純喫茶サイト（4ページ）。参考サイトは和菓子店「微笑庵」（構成と雰囲気のみ参考）。デザインは Claude Design「架空カフェ デザイン案」の G. 純喫茶「純喫茶 琥珀」（和モダン）。

## 動かし方

```bash
npm install
npm run dev      # http://localhost:4321 でプレビュー
npm run build    # dist/ に静的ファイルを書き出し
```

Node.js 18.20.8 以上（推奨は 22 系）。

## ページ構成

| URL | 内容 |
| --- | --- |
| `/` | トップ（縦書きFV・お知らせ・お品書き抜粋・あゆみ・店舗情報） |
| `/menu/` | お品書き（モーニング・珈琲・軽食・甘味） |
| `/history/` | 琥珀のあゆみ（年表・変えずに守ってきたこと） |
| `/shop/` | 店舗情報（外観・地図） |

## フォルダ構成

```
src/
├── data/site.ts            … 文言・メニュー・ナビ（ここを直せば全ページに反映）
├── styles/global.css       … 色・余白・レスポンシブ（PC / ≤1023px / ≤599px）
├── layouts/BaseLayout.astro… head・ヘッダー・フッター
├── pages/                  … 各ページ
└── components/             … セクションごとのコンポーネント
```

## 色を変える

`global.css` の `--accent`（朱）を変えると、帯・縦札・見出しの赤がまとめて変わります。

## 縦書き

`.vertical` クラス（`writing-mode: vertical-rl`）で縦書きにしています。FV・あゆみの見出し・メニューの札で使用。

## ファーストビューを動画にする

`index.astro` の `.hero__photo` の中の `<Photo>` を `<video autoplay muted loop playsinline poster="...">` に置き換えると、参考にした和菓子店サイトのような動画FVになります。

## 写真の差し替え

`Photo.astro` がプレースホルダーです。写真を `public/images/` に置いて、
`<Photo label="..." />` を `<Photo label="..." src="/images/xxx.jpg" />` にすると画像が表示されます。

## 公開（Vercel の場合）

1. GitHub にリポジトリを作って push
2. Vercel で「Add New → Project」からリポジトリを選ぶ
3. Framework は Astro が自動選択されるので、そのまま Deploy
4. 決まったURLを `astro.config.mjs` の `site` に入れる
