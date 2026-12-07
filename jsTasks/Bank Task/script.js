let balance = 500;

function checkBalance() {
  console.log("Your balance is: £" + balance);
}

function deposit(amount) {

  if (amount <= 0) {
    console.log("Error: You must deposit more than £0.");
  } else {

    balance = balance + amount;
    console.log("You deposited £" + amount + ". New balance: £" + balance);
  }
}
