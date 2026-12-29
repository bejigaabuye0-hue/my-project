// EXERCISE 1: LAUGH FUNCTION

function laugh(num) {
    let result = "";

    for (let i = 0; i < num; i++) {
        result += "ha";
    }

    return result + "!";
}

console.log("EXERCISE 1");
console.log(laugh(0));
console.log(laugh(3));
console.log(laugh(7));


// EXERCISE 2: BUILD TRIANGLE FUNCTION

function buildTriangle(width) {
    let triangle = "";

    for (let i = 1; i <= width; i++) {
        for (let j = 1; j <= i; j++) {
            triangle += "*";
        }

        triangle += "\n";
    }

    return triangle;
}

console.log("EXERCISE 2");
console.log(buildTriangle(5));