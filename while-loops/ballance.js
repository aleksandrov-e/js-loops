function balance(input) {
  let index = 0;
  let command = input[index];
  let sum = 0;

  while (command !== "NoMoreMoney") {
    let money = Number(command);
    console.log(`Increase: ${money.toFixed(2)}`);
    
    sum += money;
    index++;
    command = input[index];
  }

  console.log(`Total: ${sum.toFixed(2)}`);
}

balance([
  "5.51",
  "69.42",
  "100",
  "NoMoreMoney"
]);