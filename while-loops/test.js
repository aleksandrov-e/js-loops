function solve(input){
   let index = 0;
   let n = Number(input[index]);
   while(n > 0){
      if(n % 3 ===0){
        console.log(`Числото ${n} е кратно на 3.`)
      }
      n--;
   }
}
solve(["9"])