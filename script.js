// ============================
// DATA STORAGE
// ============================
let arrests = [];
let warrants = [];
let vehicles = [];
let gangs = [];
let currentUser = null;
let editingEntry = null;

// Mock users
const users = [
    { badge: "100", password: "chief", rank: "Chief" },
    { badge: "101", password: "officer", rank: "Officer" }
];

// ============================
// LOGIN FUNCTIONS
// ============================
function login() {
    const badge = document.getElementById("badge").value;
    const password = document.getElementById("password").value;
    const user = users.find(u => u.badge === b
