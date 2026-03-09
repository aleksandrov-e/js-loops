function solve(input){
   let index = 0;
   let element = input[index];

   while(element !== "Stop"){
      console.log(element);

      index++;
      element = input[index];
   }
}
solve(["Emo",

"League",

"Sofia",

"Bulgaria",

"SomeText",

"Stop",

"AfterStop",

"Europe",

"HelloWorld"])