/*
    1. Traffic light. Using switch, print the following texts based on the colour
    red = stop,
    yellow = prepare to stop,
    green = go,
    other = invalid colour,

 */

// code here


const light = 'red';

switch(light) {
  case 'red' :
    console.log('stop'):
    break;
  case 'yellow' :
    console.log('prepare to stop'):
    break;
  case 'green' :
    console.log('go'):
    break;
  default:
    console.log('invalid colour')
}

/*

2. Take two numbers, using switch statement for the operator, print out the result. For invalid operator, say it is invalid and what is valid
 */

// code here

const num1 = 10;
const num2 = 5;
const operator = '+';

switch (operator) {
    case '+':
        console.log(num1 + num2);
        break;
    case '-':
        console.log(num1 - num2);
        break; 
    case '*':
        console.log(num1 * num2);
        break;
    case '/':
        console.log(num1 / num2);
        break;
    default:
        console.log('Invalid Operator');
}

/*
    3. Create a function called checkPermission that takes in a role and age.
    Usw switch to check the role
    Rules:
        - admin: allow access only if age is 18 or above
        - organiser: allow access only if age is 21 or above
        - customer: always allow access
        - unknown role: deny access
 */

// code here
function checkPermission(role, age) {
  switch (role) {
    case 'admin':
      if (age > 18) {
        console.log('Access allowed');
      } else {
        console.log('Access denied');
      }
    case 'organizer':
      if (age >= 21) {
        console.log('Access allowed');
      } else {
        console.log('Access denied');
      }
      break;
    case 'customer':
      console.log('Access allowed');
    default:
      console.log('Access denied');
  }
}

checkPermission('admin', 20);
