
// ==========================================
// EXERCISE 1: LOOPING THROUGH AN ARRAY
// ==========================================

const obj_array = [
    'alex',
    1997,
    'fullstack',
    ['chala', 'tolesa', 'marta'],
    true
];

console.log("EXERCISE 1: ARRAY ELEMENTS");

for (let i = 0; i < obj_array.length; i++) {

    console.log(obj_array[i]);

    console.log(typeof obj_array[i]);
}


// ==========================================
// EXERCISE 2: LOOPING THROUGH SOME NUMBERS
// ==========================================

var someNumbers = [7, 58, 27];

var lengthOfArray = 3;

var loopNumber = 0;

var someMessage = "";

var i;

console.log("EXERCISE 2: NUMBER ARRAY");

for (i = 0; i < lengthOfArray; i++) {

    loopNumber = i + 1;

    someMessage = "Loop " + loopNumber + ": " + someNumbers[i];

    console.log(someMessage);

}
