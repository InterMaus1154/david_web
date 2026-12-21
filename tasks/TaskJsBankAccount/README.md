# Composite task for classes

In this task I want you to create a basic bank account management "system"

There should be three classes:
- User
- Transaction
- BankAccount

## User class
- holds first name and last name and an optional middlename
- a method `getFullname` concatenates all of these into a single string
- holds date of birth as a string, in date format "YYYY-MM-DD"
- a method `getAge` that calculates the age. Hint: look at the JavaScript `Date` and `Temporal` helpers

## Transaction class
- has properties amount, previous, and createdAt. the Created at should be a datettime string at the moment of creation (again, look at `Date`)
- amount is negative if it was a withdraw, and positive if it was a deposit

## BankAccount
- in its constructor it takes in a user object, and an initial balance
- it has a class property balance
- it initialises an empty array called `transactions`
- the initial balance is at least 0 (throw an error otherwise)
- the user must be at least 16 years old (throw an error otherwise)
- it has methods: deposit and withdraw
- in each case, record a transaction object. If it was withdraw, the amount is negative, if deposit positive
- in withdraw check if the requested amount is available in the account
- it has a `printTransaction` methods, where you should loop over the transactions, and console log them in this format: `Deposited/Withdrew <amount> at <date>`

Create custom errors that you can throw, for example `UserNotAgeEligibleError`