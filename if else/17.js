let s1 = 10, s2 = 10, s3 = 10;
if(s1 === s2 && s2 === s3) {
    console.log("Equilateral");
} else if (s1 ===s2 || s2 === s3 || s1 === s3 ) {
    console.log("Isosceles");
} else {
    console.log("Scalene");
}