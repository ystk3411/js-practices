import sqlite3 from "sqlite3";

const db = new sqlite3.Database(":memory:");

const SQL_CREATE_TABLE = `CREATE TABLE IF NOT EXISTS books (
                          id INTEGER PRIMARY KEY AUTOINCREMENT,
                          title TEXT NOT NULL UNIQUE)`;
const SQL_INSERT_ERROR = "INSERT INTO books (name) VALUES (?)";
const SQL_SELECT_ERROR = "SELECT * FROM book";
const SQL_DROP_TABLE = "DROP TABLE IF EXISTS books";

function callback_error() {
  db.run(SQL_CREATE_TABLE, function () {
    console.log("テーブル作成成功");

    db.run(SQL_INSERT_ERROR, ["非同期処理の課題"], function (err) {
      if (err) {
        console.error(err.message);
      }

      db.all(SQL_SELECT_ERROR, function (err) {
        if (err) {
          console.error(err.message);
        }

        db.run(SQL_DROP_TABLE, function () {
          console.log("テーブル削除成功");
        });
      });
    });
  });
}

callback_error();
