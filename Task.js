export class Task {
  constructor(id, title, done = false) {
    this.id = id;
    this.title = title.trim();
    this.done = done;
  }

  toggle() {
    this.done = !this.done;
  }
}
