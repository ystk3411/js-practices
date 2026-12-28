import sqlite3 from "sqlite3";
import { Memo } from "./memo.js";

export class MemoRepository {
  db = new sqlite3.Database("memo_data.sqlite3");

  async createTable() {
    const sql = `
        CREATE TABLE IF NOT EXISTS memos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        content TEXT NOT NULL)`;
    await this.runPromise(sql)
      .then(() => {
      })
      .catch((err) => {
        console.log("memosテーブルの作成に失敗しました", err);
      });
  }

  async getMemos() {
    const sql = "SELECT * FROM memos";
    const memos = await this.allPromise(sql)
      .then((data) => {
        return data.map((memo) => new Memo(memo));
      })
      .catch((err) => {
        console.log("データの取得に失敗しました", err);
      });
    
    return memos;
  }

  async insertData(content) {
    const sql = "INSERT INTO memos (content) VALUES (?)";
    await this.runPromise(sql, [content])
      .then((data) => {
        console.log("データを追加しました", data);
      })
      .catch((err) => {
        console.log("データの追加に失敗しました", err);
      });
  }

  async deleteData(memo) {
    const sql = "DELETE FROM memos WHERE id = ?";
    await this.runPromise(sql, [memo.id])
    .then(() => {
      console.log("メモを削除しました")
    })
    .catch((err) => {
      console.log("メモの削除に失敗しました", err);
    });
  }

  async readData(memos) {
    for (const memo of memos) {
      console.log(memo.getFirstLine(memo.content));
    }
  }

  async runPromise(sql, params = []) {
    return new Promise((resolve, reject) => {
      this.db.run(sql, params, function (err) {
        if (err) reject(err);
        else resolve(this);
      });
    });
  }
  
  async allPromise(sql) {
    return new Promise((resolve, reject) => {
      this.db.all(sql, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }
}
