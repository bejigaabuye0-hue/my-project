
// ==========================================
// EXERCISE 1: SAVINGS ACCOUNT
// ==========================================

var savingsAccount = {

    balance: 1000,

    interestRatePercent: 1,

    deposit: function addMoney(amount) {

        if (amount > 0) {
            savingsAccount.balance += amount;
        }

    },

    withdraw: function removeMoney(amount) {

        var verifyBalance = savingsAccount.balance - amount;

        if (amount > 0 && verifyBalance >= 0) {
            savingsAccount.balance -= amount;
        }

    },

    printAccountSummary: function () {

        return "Welcome!\nYour balance is currently $" +
            savingsAccount.balance +
            " and your interest rate is " +
            savingsAccount.interestRatePercent + "%.";

    }

};


// Test the savings account

savingsAccount.deposit(500);

savingsAccount.withdraw(200);

console.log(savingsAccount.printAccountSummary());
