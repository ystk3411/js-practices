import sqlite3 from "sqlite3";

const db = new sqlite3.Database(":memory:");

const SQL_CREATE_TABLE = `CREATE TABLE IF NOT EXISTS books (
                          id INTEGER PRIMARY KEY AUTOINCREMENT,
                          title TEXT NOT NULL UNIQUE)`;
const SQL_INSERT = "INSERT INTO books (title) VALUES (?)";
const SQL_SELECT = "SELECT * FROM books";
const SQL_DROP_TABLE = "DROP TABLE IF EXISTS books";

function callback() {
  db.run(SQL_CREATE_TABLE, function () {
    console.log("テーブル作成成功");

    db.run(SQL_INSERT, ["非同期処理の課題"], function () {
      console.log("レコードを追加 ID:", this.lastID);

      db.all(SQL_SELECT, function (err, rows) {
        console.log("レコードを取得 データ:", rows);

        db.run(SQL_DROP_TABLE, function () {
          console.log("テーブル削除成功");
        });
      });
    });
  });
}

callback();
