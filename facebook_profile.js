
const facebookProfile = {

    // THREE PROPERTIES

    name: "Bona",
    friends: 1300,
    messages: ["Hello everyone!", "Welcome to my Facebook profile!"],


    // FOUR METHODS

    // 1. Add a new message
    postMessage: function (message) {
        facebookProfile.messages.push(message);
    },

    // 2. Delete a message using its index
    deleteMessage: function (index) {
        facebookProfile.messages.splice(index, 1);
    },

    // 3. Increase the number of friends
    addFriend: function () {
        facebookProfile.friends++;
    },

    // 4. Decrease the number of friends
    removeFriend: function () {
        if (facebookProfile.friends > 0) {
            facebookProfile.friends--;
        }
    }

};


// TEST THE METHODS

facebookProfile.postMessage("I am learning JavaScript!");

facebookProfile.deleteMessage(0);

facebookProfile.addFriend();

facebookProfile.removeFriend();


// DISPLAY THE FINAL OBJECT

console.log(facebookProfile);

// Display individual properties
console.log("Name:", facebookProfile.name);
console.log("Friends:", facebookProfile.friends);
console.log("Messages:", facebookProfile.messages);
