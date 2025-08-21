const myLibrary = [];

function Book(title, author, pages, read) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
}
addBookToLibrary("The Book Thief", "Markus Zusak", "600", "Not yet read");
addBookToLibrary("Divine Rivals", "Rebecca Ross", "350", "read");
addBookToLibrary("Catching Fire", "Suzanne Collins", "400", "Not yet read");

console.log(myLibrary);