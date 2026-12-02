function checkNumber(number) {
  if (number % 2 === 0) {
    console.log("Even number");
  } else {
    console.log("Odd number");
  }
}

checkNumber(10);
checkNumber(7);
checkNumber(24);

function checkValue(number) {
  if (number > 0) {
    console.log("Positive");
  } else if (number < 0) {
    console.log("Negative");
  } else {
    console.log("Zero");
  }
}

checkValue(15);
checkValue(-8);
checkValue(0);

function checkEligibility(age) {
  if (age >= 18) {
    console.log("You are eligible to vote");
  } else {
    console.log("You are not eligible to vote");
  }
}

checkEligibility(20);
checkEligibility(16);
checkEligibility(18);

function calculate(num1, num2, operator) {
  if (operator === "+") {
    console.log(num1 + num2);
  } else if (operator === "-") {
    console.log(num1 - num2);
  } else if (operator === "*") {
    console.log(num1 * num2);
  } else if (operator === "/") {
    if (num2 === 0) {
      console.log("Cannot divide by zero");
    } else {
      console.log(num1 / num2);
    }
  } else {
    console.log("Invalid operator");
  }
}

calculate(10, 5, "+");
calculate(10, 5, "-");
calculate(10, 5, "*");
calculate(10, 5, "/");
calculate(10, 0, "/");
calculate(10, 5, "%");

function calculateDiscount(price) {
  if (price > 50000) {
    console.log(price - price * 0.1);
  } else if (price >= 20000) {
    console.log(price - price * 0.05);
  } else {
    console.log(price);
  }
}

calculateDiscount(60000);
calculateDiscount(30000);
calculateDiscount(15000);

function calculateBonus(salary, yearsOfExperience) {
  if (salary > 100000 && yearsOfExperience >= 5) {
    console.log(salary * 0.2);
  } else if (salary > 100000 || yearsOfExperience >= 5) {
    console.log(salary * 0.1);
  } else {
    console.log(0);
  }
}

calculateBonus(150000, 6);
calculateBonus(120000, 2);
calculateBonus(80000, 6);
calculateBonus(80000, 2);

function withdrawMoney(balance, withdrawalAmount) {
  if (withdrawalAmount > balance) {
    console.log("Insufficient funds");
  } else if (withdrawalAmount <= 0) {
    console.log("Invalid withdrawal amount");
  } else if (withdrawalAmount > 100000) {
    console.log("Withdrawal limit exceeded");
  } else {
    console.log(balance - withdrawalAmount);
  }
}

withdrawMoney(200000, 50000);
withdrawMoney(30000, 50000);
withdrawMoney(200000, 150000);
withdrawMoney(100000, 0);




