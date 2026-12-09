import { runPromise, allPromise } from "./promise.js";

const SQL_CREATE_TABLE = `CREATE TABLE IF NOT EXISTS books (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL UNIQUE)`;
const SQL_INSERT_ERROR = "INSERT INTO books (name) VALUES (?)";
const SQL_SELECT_ERROR = "SELECT * FROM book";
const SQL_DROP_TABLE = "DROP TABLE IF EXISTS books";

runPromise(SQL_CREATE_TABLE)
  .then(() => {
    console.log("テーブル作成成功");
  })
  .then(() => {
    runPromise(SQL_INSERT_ERROR, ["非同期処理の課題"])
      .then((result) => {
        console.log("レコードを追加 ID:", result.lastID);
      })
      .catch((err) => {
        console.error(err.message);
      });
  })
  .then(() => {
    allPromise(SQL_SELECT_ERROR)
      .then((result) => {
        console.log("取得データ：", result);
      })
      .catch((err) => {
        console.error(err.message);
      });
  })
  .then(() => {
    runPromise(SQL_DROP_TABLE).then(() => {
      console.log("booksテーブルを削除しました");
    });
  });
