import { runPromise, allPromise } from "./promise.js";

const SQL_CREATE_TABLE = `CREATE TABLE IF NOT EXISTS books (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL UNIQUE)`;
const SQL_INSERT = "INSERT INTO books (title) VALUES (?)";
const SQL_SELECT = "SELECT * FROM books";
const SQL_DROP_TABLE = "DROP TABLE IF EXISTS books";

runPromise(SQL_CREATE_TABLE)
  .then(() => {
    console.log("テーブル作成成功");
  })
  .then(() => {
    runPromise(SQL_INSERT, ["非同期処理の課題"]).then((result) => {
      console.log("レコードを追加 ID:", result.lastID);
    });
  })
  .then(() => {
    allPromise(SQL_SELECT).then((result) => {
      console.log("取得データ：", result);
    });
  })
  .then(() => {
    runPromise(SQL_DROP_TABLE).then(() => {
      console.log("booksテーブルを削除しました");
    });
  });
