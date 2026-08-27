const registrationForm = document.getElementById("registration");
const loginForm = document.getElementById("login");
const errorDisplay = document.getElementById("errorDisplay");
const usernameInput = registrationForm.querySelector('[name="username"]');
const emailInput = registrationForm.querySelector('[name="email"]');
const passwordInput = registrationForm.querySelector('[name="password"]');
const passwordConfirmInput = registrationForm.querySelector(
  '[name="passwordCheck"]',
);
const termsInput = registrationForm.querySelector('[name="terms"]');
const persistInput = loginForm.querySelector('[name="persist"]');
let terms = false;
let persist = false;
const users = JSON.parse(localStorage.getItem("users")) || [];

// Function for hidding password
function addPasswordToggle(passwordInput) {
  const eyeButton = document.createElement("button");
  eyeButton.textContent = "👁️";
  eyeButton.type = "button";

  eyeButton.style.position = "absolute";
  eyeButton.style.right = "10px";
  eyeButton.style.top = "50%";
  eyeButton.style.transform = "translateY(-50%)";
  eyeButton.style.border = "none";
  eyeButton.style.background = "none";
  eyeButton.style.cursor = "pointer";

  const wrapper = document.createElement("div");

  wrapper.style.position = "relative";
  wrapper.style.display = "inline-block";

  passwordInput.parentNode.insertBefore(wrapper, passwordInput);
  wrapper.appendChild(passwordInput);
  wrapper.appendChild(eyeButton);

  eyeButton.addEventListener("click", () => {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      eyeButton.textContent = "🙈";
    } else {
      passwordInput.type = "password";
      eyeButton.textContent = "👁️";
    }
  });
}

// Register part

// Check registration username
function userNameCheck() {
  const usernameRegex = /^(?=.{4,}$)(?!^(.)\1+$)[A-Za-z0-9]+$/;
  const errorMessage = `1) The username cannot be blank.
  2) The username must be at least four characters long.
3) The username must contain at least two unique characters
4) The username cannot contain any special characters or whitespace.`;

  usernameInput.addEventListener("input", () => {
    if (!usernameRegex.test(usernameInput.value)) {
      usernameInput.setCustomValidity("Please valid username");
      showError(errorMessage, usernameInput);
    } else {
      hideError();
      usernameInput.setCustomValidity("");
    }
  });
}

// Check registration email
function emailCheck() {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  emailInput.addEventListener("input", () => {
    if (!emailRegex.test(emailInput.value.trim())) {
      emailInput.setCustomValidity("Please enter a valid email address.");
      showError("The email must be a valid email address", emailInput);
    } else if (emailInput.value.trim().toLowerCase().endsWith("@example.com")) {
      emailInput.setCustomValidity("Emails from example.com are not allowed.");
      showError("Emails from example.com are not allowed.", emailInput);
    } else {
      hideError();
      emailInput.setCustomValidity("");
    }
  });
}

// Check registration password
function passwordCheck() {
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{12,}$/;

  const errorMessage = `1) Passwords must be at least 12 characters long.
2) Passwords must have at least one uppercase and one lowercase letter.
3) Passwords must contain at least one number.
4) Passwords must contain at least one special character.`;
  passwordInput.type = "password";
  addPasswordToggle(passwordInput);

  passwordInput.addEventListener("input", () => {
    passwordInput.setCustomValidity("");

    if (!passwordRegex.test(passwordInput.value)) {
      passwordInput.setCustomValidity(
        "Password does not meet complexity requirements.",
      );
      showError(errorMessage, passwordInput);
    }

    if (passwordInput.value.toLowerCase().includes("password")) {
      passwordInput.setCustomValidity(
        'Password cannot contain the word "password".',
      );
      console.log("password");
      showError('Password cannot contain the word "password".', passwordInput);
    }

    if (
      usernameInput.value &&
      passwordInput.value
        .toLowerCase()
        .includes(usernameInput.value.toLowerCase())
    ) {
      passwordInput.setCustomValidity(
        'Password cannot contain the "username".',
      );
      showError('Password cannot contain the "username".', passwordInput);
    }
  });
}

// Check password confirm
function passwordConfirmCheck() {
  passwordConfirmInput.type = "password";
  addPasswordToggle(passwordConfirmInput);

  passwordConfirmInput.addEventListener("input", () => {
    if (passwordInput.value !== passwordConfirmInput.value) {
      passwordConfirmInput.setCustomValidity("Both passwords must match.");
      showError("Both passwords must match.", passwordConfirmInput);
    } else {
      hideError();
      passwordConfirmInput.setCustomValidity("");
    }
  });
}

// Error show
function showError(message, input) {
  errorDisplay.style.whiteSpace = "pre-line";
  errorDisplay.style.backgroundColor = "red";
  errorDisplay.style.color = "white";
  errorDisplay.textContent = message;
  errorDisplay.style.display = "block";
  input.focus();
}

// Show successfull
function showSuccess(message) {
  errorDisplay.style.whiteSpace = "pre-line";
  errorDisplay.style.backgroundColor = "green";
  errorDisplay.style.color = "white";
  errorDisplay.textContent = message;
  errorDisplay.style.display = "block";
}

// Hide error message
function hideError() {
  errorDisplay.style.display = "none";
}

// Event listener for terms
termsInput.addEventListener("change", (e) => {
  if (!event.target.checked) {
    showError("The terms and conditions must be accepted.", termsInput);
  } else {
    hideError();
    terms = true;
  }
});

// Submit button function
function submitRegistrationForm() {
  registrationForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!registrationForm.checkValidity() || !terms) {
      registrationForm.reportValidity();
      console.log("Form invalid");

      return false;
    }

    if (checkUniqueUserName(usernameInput.value)) {
      usernameInput.setCustomValidity("Username already exists.");
      usernameInput.reportValidity();

      return false;
    }

    usernameInput.setCustomValidity("");

    const newUser = {
      userName: usernameInput.value.trim().toLowerCase(),
      email: emailInput.value,
      password: passwordInput.value,
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));
    showSuccess("User successfully registered!");
    registrationForm.reset();
  });
}

// Check unique username
const checkUniqueUserName = (userName) =>
  users.some((user) => user.userName.toLowerCase() === userName.toLowerCase());

userNameCheck();
emailCheck();
passwordCheck();
passwordConfirmCheck();
submitRegistrationForm();

// Login Part

const userNameLogin = loginForm.querySelector('[name="username"]');
const passwordLogin = loginForm.querySelector('[name="password"]');

// Check username login
function userNameLoginCheck() {
  const user = users.find(
    (user) => user.userName.toLowerCase() === userNameLogin.value.toLowerCase(),
  );

  if (userNameLogin.value.trim() === "") {
    userNameLogin.setCustomValidity("Username cannot be blank.");

    showError("Username cannot be blank.", userNameLogin);

    return false;
  }

  if (!user) {
    userNameLogin.setCustomValidity("Username does not exist.");

    showError("Username does not exist.", userNameLogin);

    return false;
  }

  hideError();
  userNameLogin.setCustomValidity("");

  return true;
}

userNameLogin.addEventListener("input", userNameLoginCheck);

// Check password login
function passwordLoginCheck() {
  const user = users.find((user) => user.password === passwordLogin.value);
  passwordLogin.type = "password";

  if (passwordLogin.value === "") {
    passwordLogin.setCustomValidity("Password cannot be blank.");

    showError("Password cannot be blank.", passwordLogin);

    return false;
  }

  if (!user) {
    passwordLogin.setCustomValidity("Password does not exist.");

    showError("Password does not exist.", passwordLogin);

    return false;
  }

  hideError();
  passwordLogin.setCustomValidity("");

  return true;
}

passwordLogin.addEventListener("input", passwordLoginCheck);
addPasswordToggle(passwordLogin);

// Event listener for keep login
persistInput.addEventListener("change", () => {
  if (event.target.checked) persist = true;
  else persist = false;
});

// Event listener for login
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!loginForm.checkValidity()) {
    loginForm.reportValidity();
    console.log("Form invalid");

    return false;
  }

  persist
    ? showSuccess("You successfully logged in and choosed keep login")
    : showSuccess("You successfully logged in");
  loginForm.reset();
});
