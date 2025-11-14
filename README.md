// index.js  (on feature/Login branch)

/**
 * signup(userName)
 * - local array inside function as required
 */
function signup(userName) {
  const users = ["alice", "bob", "charlie"];

  if (typeof userName !== "string" || userName.trim() === "") {
    return "Invalid username";
  }

  if (users.includes(userName)) {
    return "User Already Regsistered, Please Login";
  } else {
    users.push(userName);
    return "Signup Sucessfull, Please Login";
  }
}

/**
 * login(userName, password)
 * - local array inside the function with some usernames
 * - if userName present and password === "Emp@123" => "Login Sucessfull..."
 * - if userName not present => "User Not Found, Please Signup"
 * - if userName present but password incorrect => "Wrong Password...."
 */
function login(userName, password) {
  // array declared inside function as the assignment requested
  const users = ["alice", "bob", "charlie"];

  if (typeof userName !== "string" || userName.trim() === "") {
    return "User Not Found, Please Signup";
  }

  if (!users.includes(userName)) {
    return "User Not Found, Please Signup";
  }

  // user exists
  if (password === "Emp@123") {
    return "Login Sucessfull...";
  } else {
    return "Wrong Password....";
  }
}

// export both functions
module.exports = { signup, login };

/* example usage (not required for submission):
console.log(signup("bob"));       // User Already Regsistered, Please Login
console.log(signup("david"));     // Signup Sucessfull, Please Login
console.log(login("alice","Emp@123")); // Login Sucessfull...
console.log(login("alice","xyz"));     // Wrong Password....
console.log(login("new","abc"));       // User Not Found, Please Signup
*/
