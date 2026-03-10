function biggestNumber(input) {
   let index = 0;
   let command = input[index];
   let max = Number.MIN_SAFE_INTEGER;

   while (command !== "Stop") {
      let number = Number(command);

      if (number > max) {
         max = number;
      }

      index++;
      command = input[index];
   }

   console.log(max);
}

biggestNumber([
"100",
"99",
"80",
"70",
"Stop"
]);