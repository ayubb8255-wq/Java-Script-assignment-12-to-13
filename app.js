// ====
// Q:1.
// ====

// Take a character input from user
let input = prompt("Enter a character:");

// Get ASCII code of the character
let code = input.charCodeAt(0);

// Check using ASCII ranges
if (code >= 48 && code <= 57) {
    alert("It is a number");
}
else if (code >= 65 && code <= 90) {
    alert("It is an uppercase letter");
}
else if (code >= 97 && code <= 122) {
    alert("It is a lowercase letter");
}
else {
    alert("It is neither a number nor a letter");
}

// ====
// Q:2.
// ====

// take two integers from user
var num1 = +prompt("Enter first integer:");
var num2 = +prompt("Enter second integer:");

// check which one is larger or equal
if (num1 > num2) {
    alert("First number is larger");
}
else if (num2 > num1) {
    alert("Second number is larger");
}
else {
    alert("Both numbers are equal");
}

// ====
// Q:3.
// ====

// take number input from user
let num = +prompt("Enter a number:");

// check whether number is positive, negative or zero
if (num > 0) {
    alert("The number is positive");
}
else if (num < 0) {
    alert("The number is negative");
}
else {
    alert("The number is zero");
}


// ====
// Q:4.
// ====

// take a character input from user
let char = prompt("Enter a character:");

// check if it is a vowel
if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u" ||
    char === "A" || char === "E" || char === "I" || char === "O" || char === "U") {
    alert(true);
}
else {
    alert(false);
}


// ====
// Q:5.
// ====

// store correct password
let correctPassword = "12345";

// ask user to enter password
let userPassword = prompt("Enter your password:");

// validate password
if (userPassword === "" || userPassword === null) {
    alert("Please enter your password");
}
else if (userPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password");
}
else {
    alert("Incorrect password");
}

// ====
// Q:6.
// ====

// declare variables
let greeting;
let hour = 13;

// correct if/else statement
if (hour < 18) {
    greeting = "Good day";
}
else {
    greeting = "Good evening";
}

alert(greeting);


// ====
// Q:7.
// ====

// take time input from user in 24-hour format
let time = +prompt("Enter time in 24-hour format (e.g. 1900):");

// check time and display message
if (time >= 0 && time < 1200) {
    alert("Good Morning");
}
else if (time >= 1200 && time < 1700) {
    alert("Good Afternoon");
}
else if (time >= 1700 && time < 2100) {
    alert("Good Evening");
}
else if (time >= 2100 && time <= 2359) {
    alert("Good Night");
}
else {
    alert("Invalid time");
}