import { seedUsers } from "../data/users";
import { seedLoans } from "../data/loans";

export function initStorage() {
  if (!localStorage.getItem("users")) {
    localStorage.setItem("users", JSON.stringify(seedUsers));
  }

  if (!localStorage.getItem("loans")) {
    localStorage.setItem("loans", JSON.stringify(seedLoans));
  }
}

export function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

export function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

export function getLoans() {
  return JSON.parse(localStorage.getItem("loans")) || [];
}

export function setLoggedInUser(user) {
  localStorage.setItem("loggedInUser", JSON.stringify(user));
}

export function getLoggedInUser() {
  return JSON.parse(localStorage.getItem("loggedInUser"));
}

export function logoutUser() {
  localStorage.removeItem("loggedInUser");
}
