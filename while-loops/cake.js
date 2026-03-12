function cake(input){
   let cakeHeight = Number(input[0]);
   let cakeLength = Number(input[1]);
   let cakePieces = cakeHeight * cakeLength;

   let index = 2;
   let command = input[index];

   while(command !== "STOP"){
      let piecesTaken = Number(command);
      cakePieces -= piecesTaken;

      if(cakePieces < 0){
         console.log(`No more cake left! You need ${Math.abs(cakePieces)} pieces more.`);
         return;
      }

      index++;
      command = input[index];
   }

   console.log(`${cakePieces} pieces left.`);
}

cake(["10","2","2","4","6","STOP"]);