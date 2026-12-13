const USERS_KEY = "ig_users";
const SESSION_KEY = "ig_current_user";

// Pages
const authPage = document.getElementById("auth-page");
const feedPage = document.getElementById("feed-page");

// Auth Form Elements
const authForm = document.getElementById("auth-form");
const backToLoginBtn = document.getElementById("back-to-login-btn");
const signupTagline = document.getElementById("signup-tagline");
const emailInput = document.getElementById("email");
const fullnameBox = document.getElementById("fullname-box");
const fullnameInput = document.getElementById("fullname");
const usernameBox = document.getElementById("username-box");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const togglePassBtn = document.getElementById("toggle-pass");
const submitBtn = document.getElementById("submit-btn");
const errorText = document.getElementById("error-text");
const switchPrompt = document.getElementById("switch-prompt");
const switchLink = document.getElementById("switch-link");

// Feed Page Elements
const navUsername = document.getElementById("nav-username");
const avatarLetter = document.getElementById("avatar-letter");
const displayUsername = document.getElementById("display-username");
const displayFullname = document.getElementById("display-fullname");
const postUser = document.getElementById("post-user");
const postAvatar = document.getElementById("post-avatar");
const captionUser = document.getElementById("caption-user");
const logoutBtn = document.getElementById("logout-btn");

// Like Button Elements
const likeBtn = document.getElementById("like-btn");
const likeIcon = document.getElementById("like-icon");
const likesCount = document.getElementById("likes-count");

let isLogin = true;
let isLiked = false;
let currentLikes = 184;

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem(SESSION_KEY));
}

function showError(msg) {
  errorText.textContent = msg;
  errorText.classList.remove("hidden");
}

function clearError() {
  errorText.textContent = "";
  errorText.classList.add("hidden");
}

function setAuthMode(loginMode) {
  isLogin = loginMode;
  clearError();
  authForm.reset();
  togglePassBtn.classList.add("hidden");
  passwordInput.type = "password";

  if (isLogin) {
    backToLoginBtn.classList.add("hidden");
    signupTagline.classList.add("hidden");
    fullnameBox.classList.add("hidden");
    usernameBox.classList.add("hidden");
    fullnameInput.required = false;
    usernameInput.required = false;
    submitBtn.textContent = "Log in";
    switchPrompt.textContent = "Don't have an account?";
    switchLink.textContent = "Sign up";
  } else {
    backToLoginBtn.classList.remove("hidden");
    signupTagline.classList.remove("hidden");
    fullnameBox.classList.remove("hidden");
    usernameBox.classList.remove("hidden");
    fullnameInput.required = true;
    usernameInput.required = true;
    submitBtn.textContent = "Sign up";
    switchPrompt.textContent = "Have an account?";
    switchLink.textContent = "Log in";
  }
}

function renderPage() {
  const user = getCurrentUser();

  if (user) {
    authPage.classList.add("hidden");
    feedPage.classList.remove("hidden");

    const uname = user.username || user.email.split("@")[0];
    navUsername.textContent = `@${uname}`;
    avatarLetter.textContent = uname.charAt(0).toUpperCase();
    displayUsername.textContent = uname;
    displayFullname.textContent = user.fullname || user.email;
    postUser.textContent = uname;
    postAvatar.textContent = uname.charAt(0).toUpperCase();
    captionUser.textContent = uname;
  } else {
    feedPage.classList.add("hidden");
    authPage.classList.remove("hidden");
  }
}

passwordInput.addEventListener("input", () => {
  if (passwordInput.value.length > 0) {
    togglePassBtn.classList.remove("hidden");
  } else {
    togglePassBtn.classList.add("hidden");
    passwordInput.type = "password";
    togglePassBtn.textContent = "Show";
  }
});

togglePassBtn.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  togglePassBtn.textContent = isHidden ? "Hide" : "Show";
});

switchLink.addEventListener("click", (e) => {
  e.preventDefault();
  setAuthMode(!isLogin);
});

backToLoginBtn.addEventListener("click", () => {
  setAuthMode(true);
});

authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  clearError();

  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;
  let users = getUsers();

  if (isLogin) {
    const matched = users.find((u) => u.email === email && u.password === password);
    if (!matched) {
      showError("Sorry, your password or email was incorrect. Please double-check or sign up.");
      return;
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify(matched));
    authForm.reset();
    renderPage();
  } else {
    const fullname = fullnameInput.value.trim();
    const username = usernameInput.value.trim().toLowerCase();

    users = users.filter((u) => u.email !== email);

    const newUser = { email, fullname, username, password };
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
    authForm.reset();
    renderPage();
  }
});

likeBtn.addEventListener("click", () => {
  isLiked = !isLiked;
  currentLikes = isLiked ? currentLikes + 1 : currentLikes - 1;
  likeIcon.textContent = isLiked ? "♥" : "♡";
  likeBtn.classList.toggle("liked", isLiked);
  likesCount.textContent = `${currentLikes} likes`;
});

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem(SESSION_KEY);
  setAuthMode(true);
  renderPage();
});

renderPage();