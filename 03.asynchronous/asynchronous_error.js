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
  const sql = "INSERT INTO books (name) VALUES (?)";
  try {
    const result = await runPromise(sql, ["非同期処理の課題"]);
    console.log("データを追加しました ID:", result.lastID);
  } catch(e) {
    console.error("データの追加に失敗しました", e);
  }
}

async function selectData() {
  const sql = "SELECT * FROM book";
  try {
    const result = await allPromise(sql);
    console.log("取得データ ID:", result);
  } catch(e) {
    console.error("データの取得に失敗しました", e);
  }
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
