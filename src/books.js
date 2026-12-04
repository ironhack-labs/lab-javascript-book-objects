// Iteration 1 | Books Array

const BooksArray = [
  //Book 1
  {
  title: "The Old Man and the Sea",
  pages: 128,
  author: "Ernest Hemingway",
  details: {
    language: "English",
    description: "One of Hemingway's most famous works, it tells the story of Santiago..."
    }
  },
//Book 2
  {
  title: "The Airbnb Story",
  pages: 256,
  author: "Leight Gallagher",
  details: {
    language: "English",
    description: "This is the remarkable behind-the-scenes story of the creation and growth of Airbnb..."
    }
  }, 
  //Book 3
  {
   title: "Educated - A Memoir",
   pages: 352,
   author: "Tara Westover",
   details: {
      language: "English",
      description: "Educated is an account of the struggle for self-invention..."
   }
  },
  // Book 4
  {
  title: "The Art of Learning",
  pages: 288,
  author: "Josh Waitzkin",
  details: {
    language: "English",
    description: "The Art of Learning takes readers through Waitzkin's unique journey to excellence. He explains in clear detail how a well-thought-out, principled approach to learning is what separates success from failure."
    }
  }
]

// Iteration 2 | Book Details
//Create a function named getBookDetails() that takes one argument - the book object. The function should return a string in the following format:
//"TITLE - AUTHOR - PAGES pages"

function getBookDetails(BookObject) {
  // Your code here:
  BookObject.forEach (book => console.log(`${book.title} - ${book.author} - ${book.pages} pages `));

}
getBookDetails(BooksArray);


// Iteration 3 | Delete Language
//Iterate over the booksArray, and delete the nested object property language from each book object.
//Once done, console.log the booksArray array to confirm that the property has been deleted from all the book objects.
//Note: You shouldn't change the booksArray manually, but instead, you should iterate over the array and delete the property from each book object.


// Your code here:
function deleteLanguage(bookArray) {
  bookArray.forEach (book => delete book.details.language);
  console.log(bookArray);
}
deleteLanguage(BooksArray);


// Iteration 4 | Estimated Reading Time
// Your code here:
function readingTime(bookArray){
  bookArray.forEach (book => book.readingTimeCalculated = Math.round(book.pages * 500 / 90));
return bookArray;
}

console.log(readingTime(BooksArray));



// Bonus: Iteration 5 | Books Dictionary

/* The `dictionary` is an object containing books grouped by author. 
 The book info is stored in arrays with structure: [title, pages]. 
*/
const dictionary = {
    "J. K. Rowling": [
        ["Harry Potter and the Philosopher's Stone", 223],
        ["Harry Potter and the Chamber of Secrets", 251],
        ["Harry Potter and the Prisoner of Azkaban", 317],
        ["Harry Potter and the Goblet of Fire", 636],
    ],
    "Neal Stephenson": [
        ["Cryptonomicon", 928],
        ["Anathem", 1008],
        ["Fall; or, Dodge in Hell", 896],
    ],
    "Malcolm Gladwell": [
        ["Outliers", 320],
        ["Blink", 287],
    ],
};

function booksByAuthor(bookArray) {
  // Your code here:
 // const filteredBook = bookArray.map (element => )
  
}



// Bonus: Iteration 6 | Average Page Count
function averagePageCount() {
  // Your code here:
  
}
