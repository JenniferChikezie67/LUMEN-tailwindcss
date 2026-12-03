let tableSection = document.getElementById('tableSection');
let cardSection = document.getElementById('cardSection');
let tableBTN = document.getElementById('tableBTN');
let cardBTN = document.getElementById('cardBTN');

// let user = {
//     firstname: '',
//     lastname: '',
//     email: '',
//     phone: ''
// }

let users = [
    // {
    //     firstname: 'Amadi',
    //     lastname: 'John',
    //     email: 'amadijohn@gmail.com',
    //     phone: '09012345678'
    // }
]


let fetchUsers = () => {
    return fetchUsersFromStorage(); // This line gets the dummy users array declared as sample from above
}

let displayUsersTable = () => {
    // Fetch / Get the users from storage.
    let users = fetchUsers();
    let userTable = document.getElementById("usersTable");
    let userList = '';

    if (users.length > 0) {
        users.forEach((user, index) => {
            userList += `<tr>
                    <td class="border text-center p-1">${index + 1}</td>
                    <td class="border p-1">${user.firstname} ${user.lastname}</td>
                    <td class="border p-1">${user.phone}</td>
                    <td class="border p-1">${user.email}</td>
                    <td class="border p-1">
                        <button
                            class="border py-1 px-3 cursor-pointer rounded-lg bg-emerald-700 text-secondary-7 text-white">
                            view
                        </button>
                        <button
                            class="border py-1 px-3 cursor-pointer rounded-lg bg-emerald-700 text-secondary-7 text-white">
                            Delete
                        </button>
                    </td>
                </tr>`;
        })
    } else {
        userList += `<tr>
                    <td class="border text-center py-4" colspan="5">
                        No User Record Found
                    </td>
                </tr>`;
    }

    userTable.innerHTML = userList;
}
displayUsersTable();

let displayUsersCards = () => {
    // Fetch / Get the users from storage.
    let users = fetchUsers();
    let userCard = document.getElementById("usersCard");
    let userList = '';

    if (users.length > 0) {
        users.forEach((user, index) => {
            userList += `<div class="w-60 card text-center rounded-xl p-4 relative bg-black/30 overflow-hidden">
                <div class="rounded-full bg-emerald-700 h-25 w-25 mx-auto mt-10"></div>
                <h2 class="text-2xl font-semibold my-3 capitalize">${user.firstname} ${user.lastname}</h2>
                <p class="pt-2 border-t border-secondary-7/50 text-sm">${user.phone}</p>
                <p class=" text-sm">${user.email}</p>
                <div class="space-x-3 mt-2">
                    <button class="rounded-xl text-sm py-1.5 px-5 bg-black/10">view</button>
                    <button class="rounded-xl text-sm py-1.5 px-5 bg-black/10">delete</button>
                </div>
            </div>`;
        })
    } else {
        userList += `<div> No User Found! </div>`;
    }

    userCard.innerHTML = userList;
}
displayUsersCards();


let toggleDisplay = (state) => {
    storeDisplayState(state); // called the method to store the state into local storage
    displayBasedOnState(); // call the method to display the data (according to stored state)
    window.location.reload();
}

// Display the data based on current state
let displayBasedOnState = () => {
    if (displayState == 'table') {
        tableSection.classList.remove('hidden');
        cardSection.classList.add('hidden');
        tableBTN.classList.add('active');
        cardBTN.classList.remove('active');
    } else {
        tableSection.classList.add('hidden');
        cardSection.classList.remove('hidden');
        tableBTN.classList.remove('active');
        cardBTN.classList.add('active');
    }
}
displayBasedOnState();


// Handle Form Submit
document.forms['userRegForm'].addEventListener('submit', (ev) => {
    ev.preventDefault();
    let targetForm = ev.target;

    let user = {
        firstname: targetForm['firstNameInput'].value,
        lastname: targetForm['lastNameInput'].value,
        email: targetForm['userEmail'].value,
        phone: targetForm['userPhoneNo'].value
    }

    // users.push(user);   // When we were using the dummy user array
    addUserToStorage(user) // Sends the user object to the `addUserToStorage()`, so it can store it in the local storage 
    displayUsersTable();
    targetForm.reset();
})