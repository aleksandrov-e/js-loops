function steps(input) {
   let index = 0;
   let goal = 10000;
   let stepsSum = 0;

   while (stepsSum < goal) {
      let command = input[index++];

      if (command === "Going home") {
         let stepsToHome = Number(input[index]);
         stepsSum += stepsToHome;
         break;
      }

      let steps = Number(command);
      stepsSum += steps;
   }

   if (stepsSum >= goal) {
      console.log(`Goal reached! Good job! ${stepsSum - goal} steps over the goal!`);
   } else {
      console.log(`${goal - stepsSum} more steps to reach goal.`);
   }
}

steps(["1000","1500","2000","6500"]);