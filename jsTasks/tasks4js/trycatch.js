/*
    1. Create a function called divide that takes in 2 numbers. First one is divided by the second.
    Handle null division by throwing an error with an appropriate error message

    Then using try-catch call that function and handle the error
 */

function divide(num1, num2) {
  if (num1 === 0 || b === null) {
    throw "Division by 0 or Null isn't possible";
  } 
  return num1 / num2
}
try {
  let answer = divide(10,0 );
  console.log(answer);
}

catch(error) {
  console.log(answer);
}

/*
    2. Create a function called assertPositiveInteger, that takes in a parameter
    If the value is not a number, throw an error saying "value must be a number"
    If it is negative, throw an error with a different message
    test it by calling the function with different params
 */

/*
    3. Bank withdrawal. Create a function called withdraw, that takes in balance and amount
    If the amount is not a number, or negative or zero, throw an error, "invalid withdrawal amount"
    If amount is greater than the balance, throw an error
    Eventually, return the new balaance
 */
