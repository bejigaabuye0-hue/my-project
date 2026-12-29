//an office must decide who gets a licence. application must be at least 18, pass the drivingntest and have good vision .
//  say how many years to wait, or say what is missing . give me code for this question

// Driving Licence Eligibility

const age = 16;
const passedDrivingTest = false;
const goodVision = true;

// Check driving licence requirements

if (age >= 18 && passedDrivingTest && goodVision) {

    console.log("You are eligible for a driving licence.");

} else {

    if (age < 18) {
        console.log(`You must wait ${18 - age} more years.`);
    }

    if (!passedDrivingTest) {
        console.log("You are missing: Driving test.");
    }

    if (!goodVision) {
        console.log("You are missing: Good vision.");
    }

}