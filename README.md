# docs

企画書とか操作方法とかを置いてる場所

ドキュメントは Docusaurus で作っています。ソースは [website/](website/) にあります。

- 使い方ガイド: [https://launchs-org.github.io/docs/usage/](https://launchs-org.github.io/docs/usage/)
- インフラ(運用者向け)の構築手順: [infra/](infra/)
- 利用規約: [https://launchs-org.github.io/docs/terms/](https://launchs-org.github.io/docs/terms/)
- プライバシーポリシー: [https://launchs-org.github.io/docs/privacy/](https://launchs-org.github.io/docs/privacy/)

## ドキュメントの配置とバージョン管理

`website/docs/` には常に最新版だけを置きます。パスにバージョン番号を入れず、更新時は同じファイルを更新します。
トップページは `intro.md`、使い方ガイドは `usage/`、利用規約は `terms.md`、プライバシーポリシーは `privacy.md`、運用者向け資料は `infra/` に置きます。
旧 URL からのリダイレクトは `website/static/` に置きます。
