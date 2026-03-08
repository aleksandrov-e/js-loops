function smart(input) {
  let age = Number(input[0]);
  let laundryPrice = Number(input[1]);
  let toyPrice = Number(input[2]);

  let toyCount = 0;
  let money = 0;
  let giftMoney = 10;
  let steal = 0;

  for (let i = 1; i <= age; i++) {
    if (i % 2 === 0) {
      money += giftMoney;
      giftMoney += 10;
      steal++;
    } else {
      toyCount++;
    }
  }

  let finalMoney = money + toyCount * toyPrice - steal;

  if (finalMoney >= laundryPrice) {
    console.log(`Yes! ${(finalMoney - laundryPrice).toFixed(2)}`);
  } else {
    console.log(`No! ${(laundryPrice - finalMoney).toFixed(2)}`);
  }
}

smart(["10", "170.00", "6"]);