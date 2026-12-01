export{};
function calculateDiscount(price: number, discountPercent: number = 10): number {
    return price - (price * discountPercent) / 100;
}
console.log(calculateDiscount(100));
console.log(calculateDiscount(1000, 25));

// 2.Write a function called createProfile that:
function createProfile(name: string, age?: number): string {
    if (age === undefined) {
        return `${name}'s age is unknown`;
    }
    return `${name} is ${age} years old`;
}
console.log(createProfile("John"));
console.log(createProfile("Amina", 28));


// 3.Write a function called getGrade that:
function getGrade(marks: number): string {
    if (marks >= 70) return "A";
    if (marks >= 60) return "B";
    if (marks >= 50) return "C";
    if (marks >= 40) return "D";
    return "F";
}

console.log(getGrade(85));
console.log(getGrade(65));
console.log(getGrade(52));
console.log(getGrade(45));
console.log(getGrade(20));