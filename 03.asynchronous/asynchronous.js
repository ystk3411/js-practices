import sqlite3 from "sqlite3";

const db = new sqlite3.Database(":memory:");

async function main() {
  await createTable();
  await insertData();
  await selectData();
  await dropTable();
}

async function createTable() {
  const sql = `
      CREATE TABLE IF NOT EXISTS books (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL UNIQUE)`;
  await runPromise(sql)
    .then((data) => {
      console.log("booksテーブルを作成しました", data);
    })
    .catch((err) => {
      console.log("booksテーブルの作成に失敗しました", err);
    });
}

async function insertData() {
  const sql = "INSERT INTO books (title) VALUES (?)";
  await runPromise(sql, ["非同期処理の課題"])
    .then((data) => {
      console.log("データを追加しました", data);
    })
    .catch((err) => {
      console.log("データの追加に失敗しました", err);
    });
}

async function selectData() {
  const sql = "SELECT * FROM books";
  await allPromise(sql)
    .then((data) => {
      console.log("取得データ：", data);
    })
    .catch((err) => {
      console.log("データの取得に失敗しました", err);
    });
}

async function dropTable() {
  const sql = "DROP TABLE IF EXISTS books";
  await runPromise(sql)
    .then((data) => {
      console.log("booksテーブルを削除しました", data);
    })
    .catch((err) => {
      console.log("booksテーブルの削除に失敗しました", err);
    });
}

async function runPromise(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
}

async function allPromise(sql) {
  return new Promise((resolve, reject) => {
    db.all(sql, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

main();
