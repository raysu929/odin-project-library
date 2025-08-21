const myLibrary = [];

function Book(title, author, pages, read,stars) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.stars = stars;
}

function addBookToLibrary(title, author, pages, read, stars) {
  const newBook = new Book(title, author, pages, read, stars);
  myLibrary.push(newBook);
}
addBookToLibrary("The Book Thief", "Markus Zusak", "600 pages", "currently reading..", "");
addBookToLibrary("Divine Rivals", "Rebecca Ross", "350 pages", "read", "5 stars, Loved it!!");
addBookToLibrary("Catching Fire", "Suzanne Collins", "400 pages", "Not yet read.", "");
addBookToLibrary(
  "Better Than The Movies",
  "Lynn Painter",
  "350 pages",
  "read",
  "5 stars, awesome book!"
);
addBookToLibrary(
  "A Tale Of Two Cities",
  "Charles Dickens",
  "400 pages",
  "Not yet read.",
  ""
);
addBookToLibrary(
  "Fourth Wing",
  "Rebecca Yarros",
  "400 pages",
  "read",
  "5 stars, so good!"
);
addBookToLibrary(
  "Don Quixote",
  "Miguel de Cervantes",
  "1200 pages",
  "Not yet read.",
  ""
);
addBookToLibrary(
  "Six Of Crows",
  "Leigh Bardugo",
  "600 pages",
  "read",
  "5 stars, must read!"
);
addBookToLibrary(
  "Caraval",
  "Stephanie Garber",
  "400 pages",
  "Not yet read.",
  ""
);
addBookToLibrary(
  "Cruel Prince",
  "Holly Black",
  "400 pages",
  "read",
  "4.5 stars"
);
addBookToLibrary(
  "Once Upon A Broken Heart",
  "Stephanie Garber",
  "400 pages",
  "Not yet read.",
  ""
);
addBookToLibrary(
  "Dance Of Thieves",
  "Mary E. Pearson",
  "400 pages",
  "read",
  "5 stars, 1000/10!!"
);

console.log(myLibrary);

function displayBook(arr){
  const libraryContainer = document.getElementById('library');

  arr.forEach(book => {
    const bookContainer = document.createElement('div');
    bookContainer.classList.add('book-container');

    bookContainer.innerHTML = `
    <div class="book-title">${book.title}</div>
    <div> <span class="book">Author:</span> <span class="book-info">${book.author}</span> </div>
    <div><span class="book">Pages:</span> <span class="book-info">${book.pages}</span></div>
    <div><span class="book">Read status:</span> <span class="book-info">${book.read}</span></div> 
    <div><span class="book">Stars:</span> <span class="book-info">${book.stars}</span></div>
    `;

    libraryContainer.appendChild(bookContainer);
  });
}

displayBook(myLibrary);
