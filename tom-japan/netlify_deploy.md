# Netlify デプロイ＆404 対策チェックリスト

Netlify サポートの「404 の一般的な原因」ガイド（2025年7月）に沿った確認用です。

---

## 1. 公開ディレクトリ・Base directory

- **Next.js の場合**: 公開ディレクトリ（Publish directory）は**指定しない**でください。Netlify の Next.js 統合（OpenNext）が自動で `.next` と Functions を扱います。
- **Base directory**: リポジトリのルートがこのフォルダより上（例: `homepage/` や外側の `tom-japan/`）のときは、Netlify の **Base directory** に **`tom-japan`**（この `package.json` があるフォルダ）を指定してください。指定しないとビルドが失敗するか、404 の原因になります。

---

## 2. SPA リダイレクトは不要

このサイトは **Next.js（SSR/SSG）** です。Create React App のような SPA 用の `/* /index.html 200` は**追加しないでください**。Next.js Runtime がルーティング用のリダイレクトを自動生成します。

---

## 3. SSR・Next.js 統合の確認

- Netlify は Next.js を自動検出し、OpenNext でデプロイします。
- デプロイ後、Netlify の **Deploy log** で「Next.js が検出された」「リダイレクトが生成された」ようなメッセージが出ているか確認すると安心です。
- もしルート（`/`）や `/about` などで 404 になる場合は、**Base directory** が誤っていないか、**Build command** が `npm run build` になっているかを確認してください。

---

## 4. アセット・パス

- Next.js はビルド時にアセットパスを自動で解決します。`package.json` の `homepage` は未指定のままで問題ありません。
- 静的ファイルは `public/` に置くとそのパスで配信されます。

---

## 5. デプロイ前のローカル確認

ガイド推奨のとおり、**開発サーバーではなく本番ビルド**で動作確認することをおすすめします。

```bash
npm run build
npm run start
```

`http://localhost:3000` で全ページが表示されれば、Netlify でも同様に動く可能性が高いです。

---

## まとめ

| 項目 | このプロジェクトでの設定 |
|------|---------------------------|
| Base directory | リポジトリ構造に応じて `tom-japan` を指定（必要な場合のみ） |
| Build command | `npm run build` |
| Publish directory | **指定しない**（Next.js 統合に任せる） |
| SPA 用 _redirects | **不要**（Next.js が自動でルーティング） |

不明な 404 が出た場合は、Netlify の **Deploy ログ** と **デプロイファイルブラウザ** で、要求したパスに該当する出力が存在するか確認してください。

---

## 404 が出たときの確認リスト

1. **Base directory**  
   Netlify の「Site configuration」→「Build & deploy」→「Build settings」で、**Base directory** が `tom-japan`（この `package.json` があるフォルダ）になっているか確認。

2. **Next.js プラグイン**  
   `netlify.toml` に `[[plugins]] package = "@netlify/plugin-nextjs"` が書かれていること。書いたら **再デプロイ** する。

3. **再デプロイ**  
   設定を変えたあとは「Trigger deploy」→「Clear cache and deploy site」でクリーンビルドするとよい。

4. **存在しないパス**  
   存在しない URL（例: `/foo`）にアクセスした場合は、カスタム 404 ページ（`app/not-found.tsx`）が表示されます。
