import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import Enquirer from "enquirer";

export class MemoCLI {
  async inputMemo() {
    const rl = readline.createInterface({ input, output });
    const lines = [];
  
    console.log("メモを入力してください");
  
    try {
      for await (const line of rl) {
        if (line === "") {
          break;
        }
        lines.push(line);
      }
      
      return lines.join('\n');
    } finally {
      rl.close();
    }
  }

  async selectData(memos, text) {
    const response = await Enquirer.prompt({
      type: "select",
      name: "memo",
      message: text,
      choices: memos.map((memo) => ({
        name: String(memo.id),
        message: memo.getFirstLine(memo.content),
      }))
    });
    const selected = memos.find((memo) => String(memo.id) === response.memo);
    return selected
  }
}
