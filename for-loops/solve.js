function solve(input){
   let numOne = Number(input[0]);
   let numTwo = Number(input[1]);
   let sum = 0;
   let buff =""

   for(i = numOne; i <= numTwo; i++){
      if(i % 9 === 0){
        sum += i;
        buff += i + "\n";
      }
   }
   console.log(`The sum: ${sum}`);
   console.log(buff);


}
solve(["100","200"])