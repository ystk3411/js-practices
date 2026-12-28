export class Memo {
  constructor({ id = null, content }) {
    this.id = id;
    this.content = content;
  }

  isSameId(id) {
    return String(this.id) === String(id);
  }

  getFirstLine(content) {
    return content.split(/\r?\n/)[0];
  }
}
