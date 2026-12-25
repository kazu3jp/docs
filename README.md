# docs

企画書とか操作方法とかを置いてる場所

ドキュメントは Docusaurus で作っています。ソースは [website/](website/) にあり、
公開先は [https://launchs-org.github.io/docs/](https://launchs-org.github.io/docs/) です。

- 使い方ガイド: [https://launchs-org.github.io/docs/usage/](https://launchs-org.github.io/docs/usage/)
- インフラ(運用者向け)の構築手順: [https://launchs-org.github.io/docs/infra/k8s-build/](https://launchs-org.github.io/docs/infra/k8s-build/)
- launchs(v2)の利用規約: [https://launchs-org.github.io/docs/v2/terms/](https://launchs-org.github.io/docs/v2/terms/)
- launchs(v2)のプライバシーポリシー: [https://launchs-org.github.io/docs/v2/privacy/](https://launchs-org.github.io/docs/v2/privacy/)

## ドキュメントの配置ルール(website/docs/ 配下)

`website/docs/` がドキュメントの唯一の正(source of truth)です。
サイトに載せる文書はここにだけ置き、リポジトリ直下など別の場所に複製を持たせません。

### 常に最新を追う文書(ガイド・手順など)

使い方ガイドやインフラ手順のように「読者が見るべき最新の内容だけがあればよい」文書は、
トピックごとのディレクトリを `website/docs/` 直下に切って置きます。

- 例: `usage/`(使い方ガイド)、`infra/`(インフラ)
- バージョンごとのディレクトリ(v1/ v2/ ...)は作らず、内容は常に最新バージョンに合わせて更新する
- 画像などのアセットは、そのトピックのディレクトリ内の `images/` に置く

### バージョンごとに管理する文書(規約類)

利用規約やプライバシーポリシーのように「そのバージョンの時点の文面に効力・意味がある」
文書だけ、バージョン名のディレクトリ `website/docs/v{N}/` に置きます。

- 例: `v2/terms.md`、`v2/privacy.md` → URL は `/v2/terms/`、`/v2/privacy/`
- 新しいバージョンの規約を出すときは `v{N+1}/` ディレクトリを新設し、旧バージョンは過去版として残す
  (サービス側や外部から参照されている URL を維持するため、移動・削除しない)

### サイドバー・ナビゲーション

サイドバーは `website/sidebars.js` で明示的に項目を並べます(自動生成は使いません)。
新しい文書を追加したら、ここに項目を追加してください。
