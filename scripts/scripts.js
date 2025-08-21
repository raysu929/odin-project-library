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

function displayBook(arr){
  const libraryContainer = document.getElementById('library');

  arr.forEach(book => {
    const bookContainer = document.createElement('div');
    bookContainer.classList.add('book-container');

    bookContainer.innerHTML = `
    <div class="book-container">
    <div class="book-title">${book.title}</div>
    <p> <span class="book">Author:</span> <span class="book-info">${book.author}</span> </p>
    <p><span class="book">Pages:</span> <span class="book-info">${book.pages}</span></p>
    <p><span class="book">Read status:</span> <span class="book-info">${book.read}</span></p> 
    </div>
    `;

    libraryContainer.appendChild(bookContainer);
  });
}

displayBook(myLibrary);
