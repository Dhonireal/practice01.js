let num3 = 21;
if (num3 % 3 === 0 && num3 % 7 === 0) {
    console.log("Multiple of both 3 and 7");
} else if (num3 % 3 === 0) {
    console.log("Multiple of 3 only");
} else if (num3 % 7 === 0) {
    console.log("Multiple of 7 only");
} else {
    console.log("Not multiple of 3 or 7");
}