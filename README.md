# docs

企画書とか操作方法とかを置いてる場所

ドキュメントは Docusaurus で作っています。ソースは [website/](website/) にあり、
公開先は [https://launchs-org.github.io/docs/](https://launchs-org.github.io/docs/) です。

- 使い方ガイド: [https://launchs-org.github.io/docs/usage/](https://launchs-org.github.io/docs/usage/)
- インフラ(運用者向け)の構築手順: [https://launchs-org.github.io/docs/infra/k8s-build/](https://launchs-org.github.io/docs/infra/k8s-build/)
- 利用規約: [https://launchs-org.github.io/docs/terms/](https://launchs-org.github.io/docs/terms/)
- プライバシーポリシー: [https://launchs-org.github.io/docs/privacy/](https://launchs-org.github.io/docs/privacy/)

## ドキュメントの配置ルール(website/docs/ 配下)

`website/docs/` がドキュメントの唯一の正(source of truth)です。
サイトに載せる文書はここにだけ置き、リポジトリ直下など別の場所に複製を持たせません。

### 置き方

文書はすべて「現行の内容」だけをサイトに載せます。バージョン(v1/v2/...)ごとの
ディレクトリやファイルは作らず、サービスの仕様が変わったら文書をそのまま更新します。
過去の文面が必要なときは git の履歴を見ます(利用規約やプライバシーポリシーも同じ方針です)。

- トピックごとにディレクトリを切る: `usage/`(使い方ガイド)、`infra/`(インフラ)
- 規約などトピックに属さない単発の文書は `docs/` 直下に置く: `terms.md`、`privacy.md`
- 画像などのアセットは、そのトピックのディレクトリ内の `images/` に置く

### サイドバー・ナビゲーション

サイドバーは `website/sidebars.js` で明示的に項目を並べます(自動生成は使いません)。
新しい文書を追加したら、ここに項目を追加してください。
