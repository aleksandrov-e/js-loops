function tenis(input){
   let turnaments = Number(input[0]);
   let startingPoints = Number(input[1]);
   let turnamentPoints = 0;
   let index = 2;
   let wins = 0;
   for(let i = 0; i < turnaments; i++){
      let place = input[index];
      index++;

      switch(place){
        case "W": turnamentPoints += 2000;
        wins += 1;
        break;
        case "F": turnamentPoints += 1200;
        break;
        case "SF": turnamentPoints += 720;
        break;
      }
   }
   let finalPoints = startingPoints + turnamentPoints;

   console.log(`Final points: ${finalPoints.toFixed(2)}`);
   console.log(`Average points: ${(turnamentPoints / turnaments).toFixed(2)}`);
   console.log(`${(wins / turnaments)* 100} %`);
  
}

tenis(["5","1400","F","SF","W","W","SF"]);