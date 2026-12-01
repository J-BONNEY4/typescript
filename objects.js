"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let student = {
    name: "Ben",
    age: 23,
    course: "comp science",
    Isenrolled: true
};
let student2 = {
    name: "Andy",
    age: 30
};
let student3 = {
    name: "jill",
    age: 23,
    course: "Engineering"
};
let student4 = {
    name: "jill",
    age: 23,
    course: "Engineering"
};
let name = "Anne";
let scores = [60, 70, 90];
let person1 = {
    name: "Stan",
    age: 30,
    job_title: "SRE Engineering"
};
let teacher = {
    name: "Faith",
    age: 45,
    job_title: "Teacher",
    Teacher_id: 16,
    Subjects: ['English', 'french']
};
console.log(student);
console.log(student2);
function displayStudent(student) {
    console.log(student.name);
    console.log(student.age);
    console.log(student.course);
}
displayStudent({
    name: "Mike",
    age: 31,
    course: "Software Engineering"
});
function createStudent() {
    return {
        name: "Jack",
        age: 27
    };
}
//# sourceMappingURL=objects.js.map