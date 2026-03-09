function password(input){
   let index = 0;
    let username = input[index]
    index++;
   let correctPassword = input[index];
   index++;
   let enteredPassword = input[index];

    while(enteredPassword !== correctPassword){
      
      index++;
      enteredPassword = input[index];
   }

   console.log(`Welcome ${username}!`);
}
password((["Emo",

"1234",

"Pass",

"1324",

"1234"]))