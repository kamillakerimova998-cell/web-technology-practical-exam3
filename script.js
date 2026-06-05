function reverseString(){
  let str = document.getElementById("reverseInput").value;

  document.getElementById("reverseResult").innerHTML =
    str.split("").reverse().join("");
}

function extractChars(){
  let str = document.getElementById("charInput").value;

  document.getElementById("charResult").innerHTML =
    str[2] + " " + str[3];
}

function toggleCase(){
  let str = document.getElementById("toggleInput").value;

  let result = "";

  for(let char of str){

    result += char === char.toUpperCase()
      ? char.toLowerCase()
      : char.toUpperCase();
  }

  document.getElementById("toggleResult").innerHTML =
    result;
}

function findSubstring(){
  let main =
    document.getElementById("mainString").value;

  let sub =
    document.getElementById("subString").value;

  document.getElementById("substringResult").innerHTML =
    main.indexOf(sub);
}

function countSpecial(){
  let str =
    document.getElementById("specialInput").value;

  let count =
    str.replace(/[a-zA-Z0-9]/g,"").length;

  document.getElementById("specialResult").innerHTML =
    count;
}

function findRepeated(){
  let str =
    document.getElementById("repeatInput").value;

  let repeated = "";

  for(let char of str){

    if(str.indexOf(char) !== str.lastIndexOf(char)){
      repeated += char + " ";
    }
  }

  document.getElementById("repeatResult").innerHTML =
    repeated;
}

function createArray(){
  let arr = [1,2,3,4,5];

  document.getElementById("arrayResult").innerHTML =
    arr;
}

function lastElement(){
  let arr = [10,20,30,40];

  document.getElementById("lastResult").innerHTML =
    arr[arr.length - 1];
}

function tenthCharacter(){
  let str =
    document.getElementById("tenthInput").value;

  document.getElementById("tenthResult").innerHTML =
    str[9];
}

function mergeArrays(){
  let a = [1,2];
  let b = [3,4];

  document.getElementById("mergeResult").innerHTML =
    a.concat(b);
}

function doubleElements(){
  let arr = [1,2,3];

  let doubled = arr.map(x => x * 2);

  document.getElementById("doubleResult").innerHTML =
    doubled;
}

function findMaxMin(){
  let arr = [3,9,1,5];

  document.getElementById("maxminResult").innerHTML =
    "Max: " + Math.max(...arr) +
    " Min: " + Math.min(...arr);
}

function spliceInsert(){
  let arr = [1,2,5];

  arr.splice(2,0,3,4);

  document.getElementById("spliceInsertResult").innerHTML =
    arr;
}

function spliceDelete(){
  let arr = [1,2,3,4,5];

  arr.splice(1,2);

  document.getElementById("spliceDeleteResult").innerHTML =
    arr;
}

function calculate(op){
  let n1 =
    Number(document.getElementById("num1").value);

  let n2 =
    Number(document.getElementById("num2").value);

  let result;

  if(op === '+') result = n1 + n2;
  if(op === '-') result = n1 - n2;
  if(op === '*') result = n1 * n2;
  if(op === '/') result = n1 / n2;

  document.getElementById("calcResult").innerHTML =
    result;
}

function checkPrime(){
  let n =
    document.getElementById("primeInput").value;

  let prime = true;

  for(let i=2;i<n;i++){

    if(n % i === 0){
      prime = false;
    }
  }

  document.getElementById("primeResult").innerHTML =
    prime ? "Prime" : "Not Prime";
}

function checkPalindrome(){
  let str =
    document.getElementById("palindromeInput").value;

  let reversed =
    str.split("").reverse().join("");

  document.getElementById("palindromeResult").innerHTML =
    str === reversed
    ? "Palindrome"
    : "Not Palindrome";
}

function fibonacciSeries(){
  let a = 0;
  let b = 1;
  let result = "";

  for(let i=0;i<10;i++){

    result += a + " ";

    let temp = a + b;
    a = b;
    b = temp;
  }

  document.getElementById("fibonacciResult").innerHTML =
    result;
}

function powerNumber(){
  let base =
    document.getElementById("base").value;

  let power =
    document.getElementById("power").value;

  document.getElementById("powerResult").innerHTML =
    Math.pow(base,power);
}

function stringToArray(){
  let str =
    document.getElementById("arrayString").value;

  document.getElementById("arrayStringResult").innerHTML =
    str.split(",");
}

function validateEmail(){
  let email =
    document.getElementById("emailInput").value;

  let regex = /\S+@\S+\.\S+/;

  document.getElementById("emailResult").innerHTML =
    regex.test(email)
    ? "Valid"
    : "Invalid";
}

function validateMobile(){
  let mobile =
    document.getElementById("mobileInput").value;

  let regex = /^[0-9]{10}$/;

  document.getElementById("mobileResult").innerHTML =
    regex.test(mobile)
    ? "Valid"
    : "Invalid";
}

function displayData(){
  let data =
    document.getElementById("displayInput").value;

  document.getElementById("displayResult").innerHTML =
    data;
}

function validateForm(){
  let field =
    document.getElementById("requiredField").value;

  if(field === ""){
    alert("Field Required");
    return false;
  }

  return true;
}

function createPerson(){
  let person = {
    name:"Kamilla",
    age:20,
    gender:"Female"
  };

  document.getElementById("personResult").innerHTML =
    JSON.stringify(person);
}

function loopObject(){
  let person = {
    name:"Kamilla",
    age:20,
    gender:"Female"
  };

  let text = "";

  for(let key in person){
    text += key + ": " + person[key] + "<br>";
  }

  document.getElementById("loopResult").innerHTML =
    text;
}

let seconds = 0;
let interval;

function startWatch(){

  interval = setInterval(()=>{

    seconds++;

    document.getElementById("stopwatch").innerHTML =
      seconds;

  },1000);
}

function pauseWatch(){
  clearInterval(interval);
}

function resetWatch(){

  clearInterval(interval);

  seconds = 0;

  document.getElementById("stopwatch").innerHTML =
    0;
}

function showTyped(value){

  document.getElementById("typedResult").innerHTML =
    value;
}