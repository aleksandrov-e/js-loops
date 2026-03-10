function averageGrade(input){
   let studentName = input[0]; 
   let index = 1;

   let grade = 1;
   let gradesSum = 0;
   let fails = 0;

   while(grade <= 12){
      let currentGrade = Number(input[index]);
      index++;

       if (currentGrade < 4) {
            fails++;
            if (fails > 1) {
                console.log(`${studentName} has been excluded at ${grade} grade`);
                return;
            }
            continue;
        }

        gradesSum += currentGrade;
        grade++;
   }
   let averageGrade = gradesSum / 12;
   console.log(`"${studentName} graduated. Average grade: ${averageGrade.toFixed(2)}"`)
}
averageGrade(["Mimi", "5", "6", "5","6", "5", "6", "6", "2", "3"])