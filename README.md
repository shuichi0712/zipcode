# 会員登録システム

郵便番号から自動で住所を取得する会員登録フォームシステムです。

## 機能

- **会員登録フォーム**
  - 氏名
  - 年齢
  - 郵便番号（7桁入力で自動的に住所を取得）
  - 住所
- **バックエンドAPI**
  - 会員情報の登録
  - 郵便番号から住所を取得
  - SQLiteデータベースへの保存

## 技術スタック

### フロントエンド
- React 18
- TypeScript
- Vite
- Axios

### バックエンド
- Node.js
- Express
- TypeScript
- SQLite3
- Zipcloud API（郵便番号検索）

## プロジェクト構成

```
zipcode/
├── backend/              # バックエンド
│   ├── src/
│   │   ├── server.ts    # エントリーポイント
│   │   ├── routes/      # APIルート
│   │   ├── controllers/ # ビジネスロジック
│   │   ├── models/      # データモデル
│   │   └── database/    # データベース設定
│   ├── package.json
│   └── tsconfig.json
├── frontend/            # フロントエンド
│   ├── src/
│   │   ├── components/  # Reactコンポーネント
│   │   ├── services/    # API呼び出し
│   │   ├── types/       # TypeScript型定義
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## セットアップ方法

### 前提条件
- Node.js (v18以上)
- npm または yarn

### バックエンドのセットアップ

```bash
# バックエンドディレクトリに移動
cd backend

# 依存パッケージをインストール
npm install

# 開発サーバーを起動（ポート3001）
npm run dev
```

### フロントエンドのセットアップ

```bash
# フロントエンドディレクトリに移動
cd frontend

# 依存パッケージをインストール
npm install

# 開発サーバーを起動（ポート3000）
npm run dev
```

## 使い方

1. バックエンドとフロントエンドの両方を起動
2. ブラウザで `http://localhost:3000` にアクセス
3. フォームに情報を入力
   - 郵便番号を7桁入力すると、自動的に住所が取得されます
   - 例: `1600023` → `東京都新宿区西新宿`
4. 「登録」ボタンをクリックしてデータベースに保存

## API エンドポイント

### 会員登録
- **POST** `/api/members`
- リクエストボディ:
  ```json
  {
    "name": "山田太郎",
    "age": 30,
    "zipcode": "1600023",
    "address": "東京都新宿区西新宿"
  }
  ```

### 会員一覧取得
- **GET** `/api/members`

### 郵便番号から住所取得
- **GET** `/api/zipcode/:zipcode`
- 例: `/api/zipcode/1600023`

## 本番環境へのデプロイ

### バックエンド

```bash
cd backend
npm run build
npm start
```

### フロントエンド

```bash
cd frontend
npm run build
# distフォルダを静的ホスティングサービスにデプロイ
```

## ライセンス

ISC