function exam(input){
   let badGrades = Number(input[0]);
   let index = 1;

   let exerciseName = input[index++];

   let gradeSum = 0;
   let gradeCounter = 0;
   let badGradesCounter = 0;
   let lastProblem = "";

   while(exerciseName !== "Enough"){

      let grade = Number(input[index++]);

      gradeSum += grade;
      gradeCounter++;
      lastProblem = exerciseName;

      if(grade <= 4){
         badGradesCounter++;
      }

      if(badGradesCounter === badGrades){
         console.log(`You need a break, ${badGradesCounter} poor grades.`);
         return;
      }

      exerciseName = input[index++];
   }

   console.log(`Average score: ${(gradeSum / gradeCounter).toFixed(2)}`);
   console.log(`Number of problems: ${gradeCounter}`);
   console.log(`Last problem: ${lastProblem}`);
}

exam(["3","Money","6","Story","4","Spring","5","Bus","6","Enough"]);