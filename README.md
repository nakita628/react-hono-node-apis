# react-hono-node-apis

React と 2 つの Hono API の最小構成モノレポです。React アプリ(`localhost:5173`)から 2 つの Hono API
(`localhost:3001`、`localhost:3002`)をクロスオリジンで呼び出します。API は TypeSpec から
[hono-takibi](https://hono-takibi.dev) で生成しています。

```
apps/hono1         Node で動く Hono API(main.tsp -> src/routes)。http://localhost:5173 に CORS を許可
apps/hono2         同上(もう 1 つの API)
apps/client        Hono RPC クライアント(型付き `hc`)。API ごとに 1 ディレクトリで、各 API の型だけを import する
apps/react         React の SPA。各 main.tsp から生成した TanStack Query のフックを使う
packages/tsconfig  共通の tsconfig(base.json)
```

依存の向きは `react -> client -> hono1 / hono2` です。`client` が import するのは API の型だけなので、
サーバーのコードがブラウザ向けのバンドルに入ることはありません。

## 使い方

```bash
pnpm install
cp apps/hono1/.env.example apps/hono1/.env
cp apps/hono2/.env.example apps/hono2/.env
cp apps/react/.env.example apps/react/.env
pnpm dev      # react: http://localhost:5173, hono1: http://localhost:3001, hono2: http://localhost:3002(main.tsp の変更も監視して再生成)
pnpm check    # フォーマット + lint + 型チェック
pnpm build    # apps/react/dist(API はビルド不要: `pnpm --filter @repo/hono1 start`)
```

## 設定

各アプリは自分の `.env`(コミットしません)を読みます。`.env.example` からコピーしてください。

| ファイル | 変数 | 既定値 | 意味 |
| --- | --- | --- | --- |
| `apps/hono1/.env` | `PORT` | `3001` | hono1 の待ち受けポート |
| `apps/hono1/.env` | `CORS_ORIGIN` | `http://localhost:5173` | hono1 を呼び出せるオリジン |
| `apps/hono2/.env` | `PORT` | `3002` | hono2 の待ち受けポート |
| `apps/hono2/.env` | `CORS_ORIGIN` | `http://localhost:5173` | hono2 を呼び出せるオリジン |
| `apps/react/.env` | `VITE_HONO1_URL` | なし(必須) | hono1 の URL。生成されたクライアントが使う |
| `apps/react/.env` | `VITE_HONO2_URL` | なし(必須) | hono2 の URL。生成されたクライアントが使う |

API は `.env` がなくても既定値で起動します。React アプリには `VITE_HONO1_URL` と `VITE_HONO2_URL` が
必要です。API のポートを変えるときは `PORT` と対応する `VITE_HONO*_URL` を一緒に変えてください。
`VITE_HONO*_URL` はブラウザ向けのバンドルに埋め込まれるので、秘密情報を入れてはいけません。

## 生成されるファイル

`pnpm dev` の実行中は `hono-takibi --watch` も一緒に動き、`apps/hono1/main.tsp`(`apps/hono2/main.tsp`)を
保存するたびに次のファイルを書き出します。コマンドを手で実行する必要はありません。API は自動で再起動し、
React 側もそのまま更新されます。

- `apps/hono1/src/routes/index.ts` - ルートと Zod スキーマ
- `apps/client/src/hono1/index.ts` - 型付きの `hc` クライアント。`@repo/client/hono1` として import する(URL は `VITE_HONO1_URL`)
- `apps/react/src/hooks/hono1.ts` - TanStack Query のフック

hono2 も同じです(`hono1` を `hono2` に読み替えてください)。

`apps/hono*/src/index.ts` と `apps/hono*/src/handlers/*.ts` は初回だけ生成され、以降は手で書きます。

`pnpm dev` を動かさずに一度だけ生成したいとき(CI など)は `pnpm takibi` を使います。

## 注意

2 つの API のフックは React アプリの 1 つの `QueryClient` を共有します。クエリキーはパスから作られるので
(`/hono1` -> `['hono1', '/hono1']`)、同じパスを両方の API に定義するとキャッシュが衝突します。
パスは API ごとに別のものにしてください。
