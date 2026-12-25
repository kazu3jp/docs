# Launchs ドキュメント(Docusaurus)

ドキュメントの本体です。公開先は https://launchs-org.github.io/docs/ です。

- 開発サーバー: `npm install` のあと `npm start`
- ビルド: `npm run build`(出力は `build/`)

## ドキュメントの配置とバージョン管理

`website/docs/` には常に最新版だけを置きます。パスにバージョン番号を入れず、更新時は同じファイルを更新します。

- `docs/intro.md` — トップページ
- `docs/usage/` — 使い方ガイド(画像は `docs/usage/images/`)
- `docs/terms.md` — 利用規約
- `docs/privacy.md` — プライバシーポリシー
- `docs/infra/` — インフラ(運用者向け)

旧 URL からのリダイレクトは `website/static/` に置きます。

## 公開

main ブランチに `website/` を push すると、`.github/workflows/deploy-docs.yml` で GitHub Pages に公開されます。
(リポジトリの Settings > Pages の Source を「GitHub Actions」にしておく必要があります。)
