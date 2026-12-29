// Alex's data
const alexMass = 78;
const alexHeight = 1.69;

// Girma's data
const girmaMass = 92;
const girmaHeight = 1.95;

// Calculate BMI
const alexBMI = alexMass / (alexHeight * alexHeight);
const girmaBMI = girmaMass / (girmaHeight * girmaHeight);

// Compare BMI
const higherBMI = alexBMI > girmaBMI;

// Display results
console.log("Alex's BMI:", alexBMI.toFixed(2));
console.log("Girma's BMI:", girmaBMI.toFixed(2));
console.log("Does Alex have a higher BMI?", higherBMI);