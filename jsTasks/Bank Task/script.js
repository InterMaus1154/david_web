let balance = 500;

function checkBalance() {
  console.log("Your balance is: £" + balance);
}

function deposit(amount) {

  if (amount <= 0) {
    console.log("Error: You must deposit more than £0");
  } else {

    balance = balance + amount;
    console.log("You deposited £" + amount + ". New balance: £" + balance);
  }
}

function withdraw(amount) {
  
  if (amount <= 0) {
    console.log("Error: You must withdraw more than £0");
  }
    
  else if (amount > balance) {
    console.log("Error: Not enough money! You only have £" + balance")
}

  else {
    balance = balance - amount;
    console.log("You withdrew £" + amount + ". New balance: £" + balance");
  }
  
}
