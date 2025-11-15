// Project: Random Numbers, Current Date, and Rounded Number

// 1. Print a random set of numbers using a loop
console.log("--- Random Set of Numbers ---");
const numberOfRandomNumbers = 5;

for (let i = 0; i < numberOfRandomNumbers; i++) {
    const randomNumber = Math.random() * 100; // Generate random number between 0-100
    console.log(`Random Number ${i + 1}: ${randomNumber}`);
}

// 2. Print the current date
console.log("\n--- Current Date ---");
const currentDate = new Date();
console.log(`Current Date: ${currentDate.toDateString()}`);
console.log(`Full Date and Time: ${currentDate.toString()}`);

// 3. Print a rounded random number
console.log("\n--- Rounded Random Number ---");
const randomDecimal = Math.random() * 100;
const roundedNumber = Math.round(randomDecimal);
console.log(`Original Random Number: ${randomDecimal}`);
console.log(`Rounded Number: ${roundedNumber}`);
