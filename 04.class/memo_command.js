import { MemoRepository } from "./memo_repository.js";
import { MemoCLI } from "./memo_cli.js";

class MemoCommand {
  async main() {
    const repository = new MemoRepository();
    await repository.createTable();
    const memos = await repository.getMemos();
    const option = process.argv[2];
    const cli = new MemoCLI();

    if (option === undefined) {
      const memo = await cli.inputMemo();
      await repository.insertData(memo);
    } else if (option === "-l") {
      await repository.readData(memos);
    } else if (option === "-r") {
      const selected_memo = await cli.selectData(
        memos,
        "Choose a memo you want to see:",
      );
      console.log(selected_memo.content);
    } else if (option === "-d") {
      const selected_memo = await cli.selectData(
        memos,
        "Choose a memo you want to delete:",
      );
      await repository.deleteData(selected_memo);
    } else {
      throw new Error("入力された値は無効です");
    }
  }
}

const memoCommand = new MemoCommand();
memoCommand.main();
