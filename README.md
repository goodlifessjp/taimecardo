# Taimecardo

Next.js + TypeScript + Prisma + SQLite で構築した、小規模企業向け勤怠・給与システムの土台です。

## Phase 1 実装
- 認証（管理者/社員ロール）
- 社員マスタ（一覧・新規作成API）
- タイムカード打刻（出勤/退勤/休憩開始/休憩終了）
- 勤怠一覧（ロール別表示）

## セットアップ
1. `.env.example` を `.env` にコピー
2. `npm install`
3. `npx prisma generate`
4. `npx prisma migrate dev --name init`
5. `npx prisma db seed`
6. `npm run build`
7. `npm run dev`

## ログイン確認用アカウント
- 管理者
  - Email: `admin@example.com`
  - Password: `password123`
- 社員
  - Email: `employee@example.com`
  - Password: `password123`
