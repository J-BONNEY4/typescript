export {};
let x:number=25

console.log(x)
let name:string="mike"

let y=34
let lang="Typescript"
let is_student=true

let numbers:number[]= [10,20,30,40,50]
numbers.push(60)
console.log(numbers)

let bools=[true,false,false]
bools.push()

// union
let arr:(string|number|boolean)[]=[
    "Mike",23,true,"Anne",false,23.566
]

// tuple
let arr2:[string,boolean,number]=["Kevin",true,500]

