function moving(input){
   let width = Number(input[0]);
   let length = Number(input[1]);
   let height = Number(input[2]);
   let freeSpace = width * length * height;

   let index = 3;
   let command = input[index];
   let drawersSum = 0;

   while(command !== "Done"){
       let drawers = Number(command);
       drawersSum += drawers;

       if(drawersSum > freeSpace){
          console.log(`No more free space! You need ${drawersSum - freeSpace} Cubic meters more.`)
          return;
       }
       index++;
       command = input[index];
   }
   console.log(`${freeSpace - drawersSum} cubic meters left.`);
}
moving(["10",

"1",

"2",

"4",

"6",

"Done"])