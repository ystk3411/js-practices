import { runPromise, allPromise } from "./promise.js";

const SQL_CREATE_TABLE = `CREATE TABLE IF NOT EXISTS books (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL UNIQUE)`;
const SQL_INSERT_ERROR = "INSERT INTO books (name) VALUES (?)";
const SQL_SELECT_ERROR = "SELECT * FROM book";
const SQL_DROP_TABLE = "DROP TABLE IF EXISTS books";

async function main() {
  await runPromise(SQL_CREATE_TABLE);
  console.log("テーブル作成成功");

  await insertData(SQL_INSERT_ERROR);
  await selectData(SQL_SELECT_ERROR);

  await runPromise(SQL_DROP_TABLE);
  console.log("booksテーブルを削除しました");
}

async function insertData(sql) {
  try {
    const insertResult = await runPromise(sql, ["非同期処理の課題"]);
    console.log("レコードを追加 ID:", insertResult.lastID);
  } catch (err) {
    console.error(err.message);
  }
}

async function selectData(sql) {
  try {
    const selectResult = await allPromise(sql);
    console.log("取得データ：", selectResult);
  } catch (err) {
    console.error(err.message);
  }
}

main();
