let myLibrary = [];
showLibraryBooks();

const addBookBtn = document.getElementById("addBookBtn");
const addBookDialog = document.getElementById("addBookDialog");
const addBookForm = document.getElementById("addBookForm");
const cancelDialogBtn = document.getElementById("cancelDialog");

const library = document.getElementById("library");

addBookBtn.addEventListener("click", () => {
  addBookDialog.showModal();
});

addBookForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = e.target["title"].value?.trim();
  const author = e.target["author"].value?.trim();
  const pages = e.target["pages"].value;
  const read = e.target["read"].value === "true";

  addBookToLibrary(title, author, pages, read);

  addBookDialog.close();
  e.target.reset();
});

cancelDialogBtn.addEventListener("click", () => {
  addBookDialog.close();
});

// function Book(id, title, author, pages, read) {
//   this.id = id;
//   this.title = title;
//   this.author = author;
//   this.pages = pages;
//   this.read = read;
// }
// Book.prototype.toggleRead = function () {
//   this.read = !this.read;
//   console.log(this.read);
// };

class Book {
  constructor(id, title, author, pages, read) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
  }

  toggleRead() {
    this.read = !this.read;
    console.log(this.read);
  }

  get read() {
    return this._read;
  }

  set read(bool) {
    this._read = bool;
  }
}

function addBookToLibrary(title, author, pages, read) {
  const id = crypto.randomUUID();
  const newBook = new Book(id, title, author, pages, read);

  myLibrary.push(newBook);
  addBookToLibraryHtml(newBook);
}

function showLibraryBooks() {
  myLibrary.forEach(addBookToLibraryHtml);
}

function addBookToLibraryHtml(book) {
  const div = document.createElement("div");
  const title = document.createElement("h3");
  const author = document.createElement("p");
  const pages = document.createElement("p");
  const delBtn = document.createElement("button");
  const readBtn = document.createElement("button");

  title.textContent = book.title;
  author.textContent = `Автор: ${book.author}`;
  pages.textContent = `Страниц: ${book.pages}`;

  delBtn.textContent = "Удалить";
  delBtn.setAttribute("type", "button");
  delBtn.addEventListener("click", () => {
    myLibrary = myLibrary.filter((b) => b.id !== book.id);
    library.removeChild(div);
  });

  readBtn.textContent = book.read ? "Unread" : "Read";
  readBtn.setAttribute("type", "button");
  readBtn.addEventListener("click", () => {
    clickReadBtn(book.id);
    readBtn.textContent = book.read ? "Unread" : "Read";
  });

  div.dataset.id = book.id;
  div.append(title, author, pages, delBtn, readBtn);

  library.appendChild(div);
}

function clickReadBtn(bookId) {
  const book = myLibrary.find((book) => book.id === bookId);

  if (book) {
    book.read = !book.read;
  }
}
