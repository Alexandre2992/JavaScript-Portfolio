//Hour between  6am and 12 pm: good morning!
//between 12pm and 6pm: good afternonn!

let hour=9;

if( hour> 6 && hour <12)
    console.log('good morning');
else if(hour>=12 && hour <18){
    console.log('good afternoon');
}
else
    console.log('good evening');

//switch case

let role='moderator';

switch(role){
    case'guest':
        console.log('guest user');
        break;
    case'moderator':
        console.log('moderator user');
        break;

    default:
        console.log('Unkown user');
}

if(role==='moderator')
    console.log('moderator user');
else if(role==='guest')
    console.log('guest user');
else 
    console.log('Unkwown user');

//loops
for(let i=0; i<3; i++){
    console.log('Alexandre', i);
}
for(let i=0; i<3; i++){
    if(i%2 !==0) console.log(i);
}
let i=0
while(i<3){
    if(i%2 !==0) console.log(i);
    i++;
}
i=0;
do{
    if(i%2 !==0) console.log(i);
    i++;
} while(i<3);
/////// for in
const person={
    name:'Alexandre',
    age:26
};

for(let key in person)
    console.log(key, person[key]);

colors=['red','blue','green']
for(let index in colors)
    console.log(index, colors[index]);
//for...of
for(let color of colors)
    console.log(color);
//break and continue
let n=0;
while(n<3){
    ///if(n===2) break;

    if(n===1){
        n++;
        continue; //jumps to the while condition
    }
    console.log(n);
    n++;
};