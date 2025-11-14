// index.js  (on main branch)

/**
 * signup(userName)
 * - declares an array of usernames (some already present)
 * - if userName already in the array -> return "User Already Regsistered, Please Login"
 * - otherwise push the userName into the array and return "Signup Sucessfull, Please Login"
 *
 * Note: array is inside the function as requested by the assignment.
 */
function signup(userName) {
  // sample array declared inside function as required
  const users = ["alice", "bob", "charlie"];

  if (typeof userName !== "string" || userName.trim() === "") {
    return "Invalid username";
  }

  // check (case-sensitive as per simple implementation)
  if (users.includes(userName)) {
    return "User Already Regsistered, Please Login";
  } else {
    users.push(userName); // pushes into the local array
    return "Signup Sucessfull, Please Login";
  }
}

// export for usage / tests
module.exports = { signup };
