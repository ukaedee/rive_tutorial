# Rive React Starter

React + Vite で `.riv` を表示する最小構成です。

## 1. Rive ファイルを置く

`public/riv/tutorial_try.riv` にファイルを配置してください。

指定名:

- Artboard: `buttonArtboard`
- Root ViewModel: `buttonRootViewModel`
- State Machine: `buttonStateMachine`

## 2. ローカル起動

```bash
npm install
npm run dev
```

## 3. 本番ビルド

```bash
npm run build
npm run preview
```

`dist/` がデプロイ成果物です。Vercel/Netlify/Cloudflare Pages/GitHub Pages など、静的ホスティングへそのまま配置できます。
