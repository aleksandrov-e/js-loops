function oscar(input) {
   let actor = input[0];
   let points = Number(input[1]);
   let judges = Number(input[2]);
   let index = 3;

   for (let i = 0; i < judges; i++) {

      let judgeName = input[index];
      index++;

      let judgePoints = Number(input[index]);
      index++;

      let currentPoints = (judgeName.length * judgePoints) / 2;
      points += currentPoints;

      if (points > 1250.5) {
         console.log(`Congratulations, ${actor} got a nominee for leading role with ${points.toFixed(1)}!`);
         return;
      }
   }

   let needed = 1250.5 - points;
   console.log(`Sorry, ${actor} you need ${needed.toFixed(1)} more!`);
}

oscar([
"Zahari Baharov",
"205",
"4",
"Johnny Depp",
"45",
"Will Smith",
"29",
"Jet Lee",
"10",
"Matthew Mcconaughey",
"39"
]);