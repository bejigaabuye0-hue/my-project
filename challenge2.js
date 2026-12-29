// ==================================
// CHALLENGE 2 - TEST DATA 1
// ==================================

{
    const dolphins1 = (96 + 108 + 89) / 3;
    const koalas1 = (88 + 91 + 110) / 3;

    console.log("TEST DATA 1");
    console.log("Dolphins:", dolphins1);
    console.log("Koalas:", koalas1);

    if (dolphins1 > koalas1) {
        console.log("Dolphins win!");
    } else if (koalas1 > dolphins1) {
        console.log("Koalas win!");
    } else {
        console.log("Draw!");
    }
}


// ==================================
// BONUS 1 - MINIMUM SCORE 100
// ==================================

{
    const dolphins2 = (97 + 112 + 101) / 3;
    const koalas2 = (109 + 95 + 123) / 3;

    console.log("BONUS 1");
    console.log("Dolphins:", dolphins2);
    console.log("Koalas:", koalas2);

    if (dolphins2 > koalas2 && dolphins2 >= 100) {
        console.log("Dolphins win!");
    } else if (koalas2 > dolphins2 && koalas2 >= 100) {
        console.log("Koalas win!");
    } else {
        console.log("No team wins!");
    }
}


// ==================================
// BONUS 2 - MINIMUM SCORE ALSO FOR DRAW
// ==================================

{
    const dolphins3 = (97 + 112 + 101) / 3;
    const koalas3 = (109 + 95 + 106) / 3;

    console.log("BONUS 2");
    console.log("Dolphins:", dolphins3);
    console.log("Koalas:", koalas3);

    if (dolphins3 > koalas3 && dolphins3 >= 100) {
        console.log("Dolphins win!");
    } else if (koalas3 > dolphins3 && koalas3 >= 100) {
        console.log("Koalas win!");
    } else if (
        dolphins3 === koalas3 &&
        dolphins3 >= 100 &&
        koalas3 >= 100
    ) {
        console.log("Both teams draw!");
    } else {
        console.log("No team wins!");
    }
}