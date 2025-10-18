let name='Alexandre';
let age='26';
const ageConst='26';
let surname=undefined;
let color=null;//clear the value of variable
let aproved=false;//boolean

//console.log(ageConst);
let person1={
    name1: 'Alexandre',
    age1: 26
};
console.log(person1);

person1.name1='Filipe'; //dot notation
console.log(person1.name1);

person1['name1'] = 'Eva'; //Bracket notation
console.log(person1.name1);

let selection='name1'
person1[selection]='Aleberto';
console.log(person1.name1)

//arrays
let selectColors= ['red', 'blue'];
console.log(selectColors);
console.log(selectColors[1]);
selectColors[2]='yeallow';
selectColors[3]= 92;
console.log(selectColors);
console.log(selectColors.length);