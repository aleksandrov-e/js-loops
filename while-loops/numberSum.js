function numberSum(input){
   let index = 0;
   let number = Number(input[index]);
   index++;
   let sum = 0;
    while(sum < number){
        let num = Number(input[index]);
        sum += num;
        index++;
    }

    console.log(sum);
}
numberSum(["20", "1", "2", "3", "4", "5", "6"])