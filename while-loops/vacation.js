function vacation(input){
    let vacationCost = Number(input[0]);
    let savedMoney = Number(input[1]);
    let index = 2;
    let days = 0;
    let spendDays = 0;

    while(savedMoney < vacationCost){
        let action = input[index];
        index++;
        let money = Number(input[index]);
        index++;
        days++;

        if(action === "save"){
            savedMoney += money;
            spendDays = 0;
        } else if(action === "spend"){
            savedMoney -= money;
            spendDays++;
            if(savedMoney < 0){
                savedMoney = 0;
            }
        }

        if(spendDays === 5){
            console.log("You can't save the money.");
            console.log(days);
            return;
        }
    }

    console.log(`You saved the money for ${days} days.`);
}

vacation(["250",

"150",

"spend",

"50",

"spend",

"50",

"save",

"100",

"save",

"100"])