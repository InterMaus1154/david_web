LOOPS - 

/*

1. Using a for loop print out a multiplication table for numbers 1..10
print them out in A x B = C

*/

/*Code*/ 
for (let a = 1; a <= 10; a++) {
  for (let b = 1; b<= 10; b++) {
    let answer = a * b;
    console.log(a + "x" + b + "=" + answer)
  }
}

/*

2. Create a function countTo, that takes in a number, and using a for loop count up to that number from 1
*/

/*Code*/ 
function countTo(number) {
  for (let i = 1; i <= number; i++) {
    console.log(i);
  }
}


/*

3. Using a for loop calculate the sum of all numbers between 1 and 100

*/

/*Code*/ 
let total = 0:

for (let i = 1; i<= 100; i++) {
  total = total + i;
}

console.log(total);


/*

4. Using a loop, find the largest number between [12, 45, -4, -7, 200, 356, 1, 65, 215, 357, 4, 7, 42]

*/
