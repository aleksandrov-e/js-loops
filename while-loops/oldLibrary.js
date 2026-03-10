function oldLibrary(input){
   let index = 0;
   let bookName = input[index];
   index++;

   let searchedBooks = 0;
   let currentBook = input[index];

   while(currentBook !== "NoMoreBooks"){

      if(currentBook === bookName){
         console.log(`You checked ${searchedBooks} books and found it.`);
         return;
      }

      searchedBooks++;
      index++;
      currentBook = input[index];
   }

   console.log("The book you search is not here!");
   console.log(`You checked ${searchedBooks} books.`);
}

oldLibrary([
"Troy",
"Stronger",
"Life Style",
"Troy"
]);