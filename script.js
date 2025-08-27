// Part 1: Variable declarations and conditionals
// Declare some variables
const userName = "User";
let userAge = 30;

// Use a conditional (if/else) statement
if (userAge >= 18) {
    console.log(`${userName} is an adult.`);
} else {
    console.log(`${userName} is a minor.`);
}

// -------------------------------------------------------------

// Part 2: At least 2 custom functions
// Function to add two numbers
function addNumbers(a, b) {
    return a + b;
}

// Function to greet a user
function greetUser(name) {
    return `Hello, ${name}!`;
}

console.log(greetUser(userName));
console.log(`The sum of 5 and 10 is: ${addNumbers(5, 10)}`);

// -------------------------------------------------------------

// Part 3: At least 2 loop examples
// Example 1: A for loop to iterate over an array
const fruits = ["apple", "banana", "cherry"];
console.log("Here are the fruits:");
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// Example 2: A while loop to count up to a number
let count = 0;
while (count < 5) {
    console.log(`Current count is: ${count}`);
    count++;
}

// -------------------------------------------------------------

// Part 4: At least 3 DOM interactions
// Get a reference to the elements from the HTML file
const myButton = document.getElementById("myButton");
const myParagraph = document.getElementById("myParagraph");
const interactiveDiv = document.getElementById("interactive-content");

// Interaction 1: Change text content on a button click
myButton.addEventListener("click", () => {
    myParagraph.textContent = "You clicked the button! The text has changed.";
});

// Interaction 2: Change the style of an element
// Toggling a class is a common way to do this.
// We can add a class to the div to change its background color
myButton.addEventListener("click", () => {
    interactiveDiv.style.backgroundColor = "lightgreen";
});

// Interaction 3: Creating and appending a new element
// You can create a new paragraph and add it to the div
const newParagraph = document.createElement("p");
newParagraph.textContent = "This is a new paragraph created by JavaScript.";
interactiveDiv.appendChild(newParagraph);
