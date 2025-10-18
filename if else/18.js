let birthYear = 2009;
let currentYear = new Date().getFullYear();
let person = currentYear - birthYear;
if (person >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}