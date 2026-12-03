// Data Display State
let fetchCurrentState = () => {
    let state = localStorage.getItem('display_state');

    return state ?? 'table';
}

let storeDisplayState = (state) => {
    let newState = '';
    if (state !== 'table' && state !== 'grid') {
        newState = 'table';
    }else{
        newState = state;
    }

    localStorage.setItem('display_state', newState);
}

let displayState = fetchCurrentState();















// Users Storage Methods
let addUserToStorage = (user) => {
    if(!user) return; // If no user was recieved through the parameter, then return (don't do anything)

    // Fetch the list of existing users
    let existingUsers = fetchUsersFromStorage();

    // Add the new user to the existing user's list
    existingUsers.push(user);

    // Store the updated user list into local storage
    localStorage.setItem('users', JSON.stringify(existingUsers));
}

let fetchUsersFromStorage = () => {
    let users = JSON.parse(localStorage.getItem('users'));
    // return users ? users : [];
    return users ?? [];
}

let fetchAUserFromStorage = () => {

}
