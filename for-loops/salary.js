function salary(input) {
    let openedTabs = Number(input[0]);
    let salary = Number(input[1]);

    for (let i = 2; i < openedTabs + 2; i++) {
        let tab = input[i];

        switch (tab) {
            case "Facebook":
                salary -= 150;
                break;
            case "Instagram":
                salary -= 100;
                break;
            case "Reddit":
                salary -= 50;
                break;
        }

        if (salary <= 0) {
            console.log("You have lost your salary.");
            return;
        }
    }

    console.log(salary);
}

salary(["3", "500", "Facebook", "Stackoverflow.com", "softuni.bg"]);