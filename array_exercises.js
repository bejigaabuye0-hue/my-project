// ==================================
// EXERCISE 1: DOUBLE SELECTED PRICES
// ==================================

const prices = [1.23, 48.11, 90.11, 8.50, 9.99, 1.00, 1.10, 67.00];

// Double the 1st, 3rd, and 7th elements
prices[0] = prices[0] * 2;
prices[2] = prices[2] * 2;
prices[6] = prices[6] * 2;

console.log("EXERCISE 1: UPDATED PRICES");
console.log(prices);


// ==================================
// EXERCISE 2: RAINBOW ARRAY USING SPLICE()
// ==================================

const rainbow = ["Red", "Orange", "Blackberry", "Blue"];

// Step 1: Remove Blackberry
rainbow.splice(2, 1);

// Step 2: Add Yellow and Green
rainbow.splice(2, 0, "Yellow", "Green");

// Step 3: Add Purple
rainbow.splice(5, 0, "Purple");

console.log("EXERCISE 2: RAINBOW COLOURS");
console.log(rainbow);