/**
 * Why use or Avoid var?
 * var is considerd less safe than let or const due 
 * to its function scope and re-declaration ability
 *  
 */
//Redeclaration and Re-assigning
var data;//declaration
data="info1";
var data;//redeclaration
data="info2";//reassiging
console.log(data);

let a;//declaration
a = 12; //assigning
a=98;//reassiginig
console.log(a)

const PI=3.14;
//Hoisting
console.log(name1);//undefined
var name1="Aleena";
console.log(name1);
let name2="sara";
console.log(name2);
const PI1=3.14;

//Function scope and Block scope
/**
 * Function scope:
 * Syntax :
 * function function_name(){
 *     statement;
 * }
 * function_name();-->function call
 * 
 * Block scope
 * function function_name(){
 *   if(condition){
 *     statement;--->block scope
 *   } 
 * }
 */
//Hoisting with Function
greet();
function greet(){
    console.log("Hello");
}
// Hoisting with Function Expressions Uncaught TypeError 
var sayHello = function(){
    console.log("function Expression");
}
sayHello();

//Real-Time Example
function processData(){
    if(true){
        console.log(data);//undefined
        var data ="Data Loaded";
        console.log(data);//Data Loaded
    }
}
processData();
//Redeclartion with Function sco
function test(){
    var data1=25;
    var data1=35;//Allowed
    console.log(data1);
}
test();

//Re-declaration in different scope
 let num1=10;
{
    let  num1=20;
    console.log(num1);
}
console.log(num1);

//Reassigning in array using const
const arr=[1,2,3];
arr[0]=10;
console.log(arr);
//Reassigining properties in const object
const obj={name:"Aleena",age:18}
console.log(obj);
//Reassining in loop
let sum =0;
for(i=1;i<=5;i++){
    sum+=i;//reassign sum in each iteration
}
console.log(sum);

