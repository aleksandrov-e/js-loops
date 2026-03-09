function film(input){
   let filmName = input[0];
   let startingPoints = Number(input[1]);
   let judgeCount = Number(input[2]);
   
   let index = 3;

   for(let i=0;i < judgeCount;i++){
       let judgeName = input[index];
       index++;
       let judgePoints = Number(input[index]);
       index++;

       let points = (judgeName.length * judgePoints) / 2;
       startingPoints += points;

       if(startingPoints > 900){
         console.log(`Congratulations, ${filmName} is nominated with ${startingPoints.toFixed(1)} points!`);
         return;
       }  
   }
   console.log(`Sorry, ${filmName} needs ${(900 - startingPoints).toFixed(1)} more points!`);

   
}
film(["Inception",
"350.5",
"3",
"Steven",
"30",
"Maria",
"25",
"Jonathan",
"40"])