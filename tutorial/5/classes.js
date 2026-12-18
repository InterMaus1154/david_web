// const user1 = {
//     name: "John",
//     dob: "2005-12-12",
//     job: "technician",
// }

//
// const user2 = {
//     name: "Jane",
//     dob: "2006-12-12",
// }
//
//
// function user(name, dob, job) {
//     this.name = name
//     this.b = dob
//     this.job = job
//
//     return this
// }
//
// const _user = user("John", "2005-12-12", "technician")
// const _user2 = user("Jane", "2005-12-12", "technician")

function describeUser(user) {
    console.log(`Hello I am ${user.name}, I work as a ${user.job}`)
}


class User {
    constructor(name, dob, job) {
        this.name = name
        this.b = dob
        this.job = job
        this.surname = ""
    }

    describe() {
        console.log(`Hello I am ${this.name}, I work as a ${this.job}`)
    }

}

const user1 = new User("John", "2005-12-12", "technician")
const user2 = new User("Jane", "2005-12-12", "teacher")

const newUser = {...user1}

// console.log(newUser)
//
// user1.name = "Bob"
//
// console.log(newUser)
// console.log(user1)


class DivisionZeroError extends Error {
    constructor() {
        super("Division by 0 error")
    }
}


const error = new DivisionZeroError()
console.log(error.message)

class Animal {
    constructor(sound) {
        this.sound = sound
    }

    playSound() {
        console.log(this.sound)
    }
}


class Bird extends Animal {
    constructor() {
        super("I am a bird");
    }
}

class Dog extends Animal {
    constructor() {
        super("I am a dog");
    }

}


console.log(new Bird().sound)

// const Dog = {
//     sound: "I am a dog",
//     playSound() {
//         console.log(this.sound)
//     }
// }


const animals = [
    new Animal("This is just an animal"),
    new Animal("This is another animal"),
    new Bird(),
    new Dog(),
];

animals.forEach(animal => {
    animal.playSound()
})

class NotEnoughBalanceError extends Error {
    constructor(balance, requestedAmount) {
        super(`You requested to withdraw ${requestedAmount}, but your balance is ${balance}`);
    }
}

class BankAccount {
    constructor(user, startingBalance = 0) {
        this.user = user
        this.balance = startingBalance
    }

    deposit(amount) {
        this.balance += amount
    }

    withdraw(amount) {
        if (this.balance < amount) {
            throw new NotEnoughBalanceError(this.balance, amount)
        }
    }

    getBalance() {
        return this.balance
    }

    getUser() {
        return this.user
    }
}

const account = new BankAccount(user1, 100)
console.log(account.getUser())
console.log(account.getBalance())