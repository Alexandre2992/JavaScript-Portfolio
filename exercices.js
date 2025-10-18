//Exercice1: Swapp the value of these two variables:
let a='red';
let b= 'blue';
//Write the code bellow
///////My resolution:
a=null;
b=null;

a='blue';
b='red';

//write the code above
console.log(a);
console.log(b);

//////course resolution:
let a2='red';
let b2= 'blue';

let c2=a2;
a2=b2;
b2=c2;

console.log(a2);
console.log(b2);

//Exercice 2: Write a function that takes two numbers and returns the maximum of the two

function max(number1, number2){
    if (number1>number2)
        console.log(number1);
    if (number2>number1)
        console.log(number2);
}

let number1=5; let number2=10;
max(number1,number2);

function max2(number1, number2){
    return (number1>number2) ? number1:number2;
}

console.log(max2(number1,number2));