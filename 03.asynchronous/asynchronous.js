import {runPromise, allPromise} from "./promise.js";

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
      console.log("データを追加しました ID:", data.lastID);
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

main();
