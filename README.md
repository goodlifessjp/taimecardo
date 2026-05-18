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
3. `npx prisma migrate dev --name init`
4. `npm run dev`
