import { runPromise, allPromise } from "./promise.js";

const SQL_CREATE_TABLE = `CREATE TABLE IF NOT EXISTS books (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL UNIQUE)`;
const SQL_INSERT = "INSERT INTO books (title) VALUES (?)";
const SQL_SELECT = "SELECT * FROM books";
const SQL_DROP_TABLE = "DROP TABLE IF EXISTS books";

async function main() {
  await runPromise(SQL_CREATE_TABLE);
  console.log("テーブル作成成功");

  const insertResult = await runPromise(SQL_INSERT, ["非同期処理の課題"]);
  console.log("レコードを追加 ID:", insertResult.lastID);

  const selectResult = await allPromise(SQL_SELECT);
  console.log("取得データ：", selectResult);

  await runPromise(SQL_DROP_TABLE);
  console.log("booksテーブルを削除しました");
}

main();
