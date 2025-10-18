function teste(name, surname){
    console.log('Alexandre '+name +' '+ surname)
}

function multiply(number1, number2){
    return number1*number2;
}

teste('Braga', 'Barbosa');
let age2=multiply(13,2);
console.log(multiply(13,2));

//incrementation and decrementation
console.log(++age2);
console.log(--age2);
++age2;
age2+=20;
age2*=2;
age2=age2+100;
console.log(age2);
console.log(age2>=100);
console.log(age2 !==age2);

//Strict Equality (type+value) 
console.log(age2 ===age2);
console.log('age2' ===age2);

//lose Equaloty->doesn't care about the types matching
console.log(1 ==1);
console.log('1'==1);
console.log(true==1); //true=true
