function climbers(input) {
    let groups = Number(input[0]);

    let musala = 0;
    let montblanc = 0;
    let kilimanjaro = 0;
    let k2 = 0;
    let everest = 0;

    let allClimbers = 0;

    for (let i = 1; i <= groups; i++) {
        let people = Number(input[i]);
        allClimbers += people;

        if (people <= 5) {
            musala += people;
        } else if (people <= 12) {
            montblanc += people;
        } else if (people <= 25) {
            kilimanjaro += people;
        } else if (people <= 40) {
            k2 += people;
        } else {
            everest += people;
        }
    }

    console.log((musala / allClimbers * 100).toFixed(2) + "%");
    console.log((montblanc / allClimbers * 100).toFixed(2) + "%");
    console.log((kilimanjaro / allClimbers * 100).toFixed(2) + "%");
    console.log((k2 / allClimbers * 100).toFixed(2) + "%");
    console.log((everest / allClimbers * 100).toFixed(2) + "%");
}
climbers(["5",

"25",

"41",

"31",

"250",

"6"]);