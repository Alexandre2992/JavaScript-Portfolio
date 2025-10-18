// se um cliente tem mais de 100 ponts é categoria gold senão é silver

//ternery operator

let threshold=150;

let costumer= threshold> 100? 'gold' : 'silver';
console.log(costumer);

//logial AND (&&) returns TRU if both operands are TRUE
let highIncome=true
let goodCreditScore=true;
let eleigibleForLoan= highIncome && goodCreditScore;
console.log(eleigibleForLoan);

//logial OR (||) returns TRU if one operands is  TRUE
let highIncome2=true
let goodCreditScore2=false;
let eleigibleForLoan2= highIncome2 || goodCreditScore2;
console.log(eleigibleForLoan2);

//NOT (!)-> troca o true para false ou false para true
let applicationRefused = !eleigibleForLoan;
console.log(applicationRefused);

//logical operators with non-booleans
//Falsy (false)
//undefined
//null
//0
//false
//''
//NaN (not a number)

//Anything that is not Falsy -> Truthy
console.log(false ||true);
console.log(false ||'Alexandre');
console.log(false || 1);
console.log(false || 1 || 2); //retorna 1 pois é o primeiro thruthy que encontra- short circuiting

let userColor= 'red';
let defaultColor= 'blue';
let currentColor= userColor || defaultColor;
console.log(currentColor);

let userColor2= undefined;
let defaultColor2= 'blue';
let currentColor2= userColor2 || defaultColor2;
console.log(currentColor2);

//Bitwise operators
// 1= 00000001
// 2= 00000010
// 3= 00000011
console.log(1 | 2); //3
console.log(1 & 2); //0

//Read, Write, Execute->Access control system
//00000100 ->Read
//00000110 ->Read, Write
//00000111 ->Read, Write, Execute

const readPermission=4; //decimal 4 = 00000100 
const writePermission=2; //decimal 2 = 00000010
const executePermission=1;// decimal 00000001

let myPermission = 0;
myPermission= myPermission | readPermission | writePermission; //6

let message= (myPermission & readPermission)? 'yes': 'no';
console.log(message);

let myPermission2 = 0;
myPermission2= myPermission2 | writePermission; //6

let message2= (myPermission2 & readPermission)? 'yes': 'no';
console.log(message2);
