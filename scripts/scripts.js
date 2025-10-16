let myLibrary = [];

class Book {
  constructor(title, author, pages, read,stars){
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.stars = stars;
  }
}

function addBookToLibrary(title, author, pages, read, stars) {
  const newBook = new Book(title, author, pages, read, stars);
  myLibrary.push(newBook);
}
addBookToLibrary("The Book Thief", "Markus Zusak", "600 pages", "currently reading..", "");
addBookToLibrary("Divine Rivals", "Rebecca Ross", "350 pages", "read", "5 stars, Loved it!!");
addBookToLibrary("Catching Fire", "Suzanne Collins", "400 pages", "Not yet read.", "");
console.log(myLibrary);

function displayBook(arr){
const libraryContainer = document.getElementById("library");

  arr.forEach(book => {
    const bookContainer = document.createElement('div');
    bookContainer.classList.add('book-container');

    bookContainer.innerHTML = `
    <div class="book-title">${book.title}</div>
    <div> <span class="book">Author:</span> <span class="book-info">${book.author}</span> </div>
    <div><span class="book">Pages:</span> <span class="book-info">${book.pages}</span></div>
    <div><span class="book">Read status:</span> <span class="book-info">${book.read}</span></div> 
    <div><span class="book">Stars:</span> <span class="book-info">${book.stars}</span></div>
    <div class="button-container">
    <button class="read" data-id="${book.id}">Read</button>
    <button class="remove-button" data-id="${book.id}">Remove</button>
    </div>
    `;

    libraryContainer.appendChild(bookContainer);
  });
}

function deleteButton() {
const button = document.querySelectorAll('.remove-button');
button.forEach(button => {
  button.addEventListener("click", (e) => {
    const bookId = e.target.dataset.id;
    myLibrary = myLibrary.filter(book => book.id !== bookId);
    updateLibrary();
  });
});
}

function updateLibrary() {
  document.getElementById('library').innerHTML = '';
  displayBook(myLibrary);
  deleteButton();
  toggleReadButton();
}

displayBook(myLibrary);
deleteButton();
toggleReadButton();

function addButton(){
  const add = document.querySelector('.add-button');
  const popupForm = document.querySelector('.modal-overlay');

  add.addEventListener("click", () => {
popupForm.style.display = 'flex';
  });
}

function closeFormButton(){
  const closeBtn = document.querySelector('.close-form-button');
  const modal = document.querySelector('.modal-overlay');
  
  closeBtn.addEventListener('click', () => {
modal.style.display = 'none';
  })
}

addButton();
closeFormButton();

const form = document.querySelector('.book-form');
const modal = document.querySelector('.modal-overlay');

const titleInput = document.getElementById("title");
  const authorInput = document.getElementById("author");
  const pagesInput = document.getElementById("pages");
  const readInput = document.getElementById("read");
  const starsInput = document.getElementById("stars");

  
  titleInput.addEventListener("input", () => {
    if(titleInput.value.trim() === ""){
      titleInput.setCustomValidity("Please enter a title!");
    }else{
      titleInput.setCustomValidity("");
    }
  });

  
  authorInput.addEventListener("input", () => {
    if (authorInput.value.trim() === "") {
      authorInput.setCustomValidity("Please enter the authors name!");
    } else {
      authorInput.setCustomValidity("");
    }
  });

  pagesInput.addEventListener("input", () => {
    if (pagesInput.validity.badInput || pagesInput.validity.valueMissing) {
      pagesInput.setCustomValidity("Please enter the number of pages!");
    } else {
      pagesInput.setCustomValidity("");
    }
  });

  readInput.addEventListener("input", () => {
    if (readInput.value.trim() === "") {
      readInput.setCustomValidity("Please enter !");
    } else {
      readInput.setCustomValidity("");
    }
  });

form.addEventListener("submit", (e) => {
  if (!form.reportValidity()) {
    e.preventDefault();
    return;
  }
  e.preventDefault();

  const title = titleInput.value;
  const author = authorInput.value;
  const pages = pagesInput.value;
  const read = readInput.value;
  const stars = starsInput.value;

  const newBook = new Book(title, author, pages, read, stars);
  myLibrary.push(newBook);
  updateLibrary();
  form.reset();
  modal.style.display = 'none';
});

function toggleReadButton() {
  const readButtons = document.querySelectorAll(".read");

  readButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
        e.preventDefault();
      const bookId = e.target.dataset.id;
      const book = myLibrary.find((book) => book.id === bookId);

      if (book.read === "Read") {
        book.read = "Not Read";
        button.textContent = "Not Read";
        button.classList.add("not-read");
        button.classList.remove("read");
      } else {
        book.read = "Read";
        button.textContent = "Read";
        button.classList.add("read");
        button.classList.remove("not-read");
      }
    });
  });
}
