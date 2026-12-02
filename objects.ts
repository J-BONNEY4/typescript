let student:{
    name:string
    age:number
    course:string
    Isenrolled:boolean
} ={
    name:"Ben",
    age:23,
    course:"comp science",
    Isenrolled:true
}

// Type Inference.(Objects without explicitly defining types)
let student2={
    name:"Andy",
    age:30
}
// aliases.(A type alias allows you to create your own reusable type.)
type student={
    name:string
    age:number
    course:string
}

let student3:student={
    name:"jill",
    age:23,
    course:"Engineering"
}


let student4:student={
    name:"John",
    age:34,
    course:"Science"
}

type Username=string
let name:Username="Anne"
type scores=number[];
let scores:scores=[60,70,90]

// interface(An interface defines the structure an object must follow.)
interface Person{
    name:string;
    age:number;
    job_title:string
}
// extends (It means Teacher inherits all the properties from Person.)
interface Teacher extends Person{
    Teacher_id:number
    Subjects:string[]
}

let person1:Person={
    name:"Stan",
    age:30,
    job_title:"SRE Engineering"
}
let teacher:Teacher={
    name:"Faith",
    age:45,
    job_title:"Teacher",
    Teacher_id:16,
    Subjects:['English','french']
}



console.log(student)
console.log(student2)
//  Functions with object parameters()
function displayStudent(student: {name:string; age:number;course:string}):void{
    console.log(student.name)
    console.log(student.age)
    console.log(student.course)
    // student: {name: string; age: number; course: string}
// This means the function expects an object containing these three properties.
// void.means the function does not return a value
}
displayStudent({
    name:"Mike",
    age:31,
    course:"Software Engineering"
})

function createStudent():{name:string;age:number;}{
    return{
        name:"Jack",
        age:27
    }
}
type Vehicle={
    readonly no_of_doors:number;
    engine_size?:string
}
type Toyota={
    year_of_manu:number
}
type prado= Toyota & Vehicle
let car1:prado={
    no_of_doors:4,
    engine_size:"2000cc",
    year_of_manu:2019
}

type Product={
    name:string
    price:number
    quantity:number
}

let product1:Product={
    name:"milk",
    price:20,
    quantity:10
}


function calculateTotal(product:Product):number {
    return product.price*product.quantity
}
let product2:Product={
    name:"bread",
    price:20,
    quantity:5
}
console.log(calculateTotal(product1))
console.log(calculateTotal(product2))
function getProductNAme(product:Product):string{
    return product.name
}
console.log(getProductNAme(product1))
console.log(car1)


type Employee={
    name:string
    age:number
    salary:number
}

let Employee1:Employee={
    name:"Duncan",
    age:40,
    salary:1000000
}
function displayEmployee(employee:Employee):void{
    console.log(employee.name)
    console.log(employee.age)
    console.log(employee.salary)

}
displayEmployee({
    name:"Sarah",
    age:28,
    salary:85000
})

function calculateAnnualSalary(employee:Employee):number{
    return employee.salary*12
}
displayEmployee(Employee1)
console.log(calculateAnnualSalary(Employee1))