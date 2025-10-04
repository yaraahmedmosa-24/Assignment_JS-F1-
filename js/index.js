//Assignment 1//
////////////////////////////
// Question 1:
// var number=window.prompt('Enter number');
// console.log('the number you entered is:'+ number);
///////////////////////////////////////////////////////
// Question 2:
// var number=window.prompt('Enter number');
// if(number%3===0 && number%4===0)
//     console.log('yes');
// else
//     console.log('no');
///////////////////////////////////////////////////////
// Question 3:
//  var x=prompt('enter the first number:');
//  var y=prompt('enter the second number');

//  if(x>y)
//     console.log('The Max is:'+x);
//  else
//     console.log('The Max is:'+ y);
///////////////////////////////////////////////////////
// Question 4:
// var x=prompt('Enter the number to know if it is negative or positive number:');
// if(x<0)
//     console.log('The number is Negative:'+x);
// else
//     console.log('The number is Positive:'+x);
///////////////////////////////////////////////////////
// Question 5:
// var a=prompt('First number:');
// var b=prompt('Second number:');
// var c=prompt('Third number:');

// if(a>b && a>c){
//     console.log("The Max number:"+ a);
//     if(b>c)
//         console.log("The Min number:"+ c);
//     else if(c>b)
//         console.log("The Min number:"+ b);    
// }
// else if(b>a && b>c){
//     console.log("The Max number:"+ b);
//     if(a>c)
//         console.log("The Min number:"+ c);
//     else if(c>a)
//         console.log("The Min number:"+ a); 
// }
// else{
//     console.log("The Max number:"+ c);
//     if(a>b)
//     console.log("The Min number:"+ b);
//     else if(b>a)
//         console.log("The Min number:"+ a); 
// }    
///////////////////////////////////////////////////////
// Question 6:
// console.log((prompt("Enter a number:") % 2 === 0) ? "Even" : "Odd");
///////////////////////////////////////////////////////
// Question 7:
// var ch = prompt("Enter an alphabet:").toLowerCase();
// if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
//   console.log(ch + " is a Vowel");
// } else {
//   console.log(ch + " is not a Vowel");
// }
/////////////////////////////////////   OR   ///////////////////////////////////////////
// var charr=window.prompt("Enter the element to check if it is vowel chars or not");
// switch(charr){
//     case "a":
//         console.log('vowel char:'+ charr);
//         break;
//     case "e":
//         console.log('vowel char:'+ charr);
//         break;
//     case "i":
//         console.log('vowel char:'+ charr);
//         break;
//     case "o":
//         console.log('vowel char:'+ charr);
//         break;
//     case "u":
//         console.log('vowel char:'+ charr);
//         break;
//     default:
//         console.log('Not vowel char:'+ charr);
// }
//
///////////////////////////////////////////////////////
// Question 8,9:
// var x= window.prompt("enter the interger value:");
// for(var i=1;i<=x;i++){
//     console.log("the printed: "+ i);
// }
///////////////////////////////////////////////////////
// Question 10:
// var x = prompt("Enter a number:");
// for (var i = 1; i <= 12; i++) {
//   console.log(x + " x " + i + " = " + (x * i) + " ");
// }
///////////////////////////////////////////////////////
// Question 11:
//  var n = prompt("Enter a number:");
//     for (var i = 1; i <= n; i++) {
//         if(i%2===0){
//             console.log(i);
//         }
//     }
///////////////////////////////////////////////////////
// Question 12:
    // var a = prompt("Enter the first number:");
    // var b = prompt("Enter the second number:");
    // console.log(a**b);
///////////////////////////////////////////////////////
// Question 13:    
// var n1 = Number(prompt("Enter marks of subject 1:"));
// var n2 = Number(prompt("Enter marks of subject 2:"));
// var n3 = Number(prompt("Enter marks of subject 3:"));
// var n4 = Number(prompt("Enter marks of subject 4:"));
// var n5 = Number(prompt("Enter marks of subject 5:"));

// console.log("The total score:" + (n1 + n2 + n3 + n4 + n5));
// console.log("The Average: " + ((n1 + n2 + n3 + n4 + n5)/5));
// console.log("The Average: " + (((n1 + n2 + n3 + n4 + n5)/500)*100));
//////////////////// HINT ////////////////////////////////
//Number() و + → بيحولوا مباشرة لأي رقم (صح أو عشري).
// parseInt() → بيقطع أي كسور (ex: "45.9" → 45).
// parseFloat() → بيخلي الكسور (ex: "45.9" → 45.9).
//////////////////// HINT ////////////////////////////////
///////////////////////////////////////////////////////
// Question 14:   
// var month = Number(prompt("Enter month number (1-12):"));

// switch(month) {
//   case 1: case 3: case 5: case 7: case 8: case 10: case 12:
//     console.log("31 days");
//     break;
//   case 4: case 6: case 9: case 11:
//     console.log("30 days");
//     break;
//   case 2:
//     console.log("28 or 29 days (February)");
//     break;
//   default:
//     console.log("Invalid month number! Please enter 1-12.");
// }
///////////////////////////////////////////////////////
// Question 15:   
// var Physical = Number(prompt("Enter marks of subject 1:"));
// var Chemistry = Number(prompt("Enter marks of subject 2:"));
// var Biology = Number(prompt("Enter marks of subject 3:"));
// var Mathematics = Number(prompt("Enter marks of subject 4:"));
// var Computer = Number(prompt("Enter marks of subject 5:"));

// var precentage=((Physical+Chemistry+Biology+Mathematics+Computer)/500)*100;

// if(precentage>=90){
//     console.log("Grade A");
// }

// else if(precentage>=80){
//     console.log("Grade B");
// }

// else if(precentage>=70){
//     console.log("Grade C");
// }

// else if(precentage>=60){
//     console.log("Grade D");
// }

// else if(precentage>=40){
//     console.log("Grade E");
// }
// else if(precentage<40){
//     console.log("Grade F");
// }
///////////////////////////////////////////////////////
///////////////////////// Questions: using switch case:////////////////////////////////
// Question 15:   ----- I implemented it above in question number 13------
///////////////////////////////////////////////////////
// Question 16:
// var charr=window.prompt("Enter the element to check if it is vowel chars or not");
// switch(charr){
//     case "a":
//         console.log('vowel char:'+ charr);
//         break;
//     case "e":
//         console.log('vowel char:'+ charr);
//         break;
//     case "i":
//         console.log('vowel char:'+ charr);
//         break;
//     case "o":
//         console.log('vowel char:'+ charr);
//         break;
//     case "u":
//         console.log('vowel char:'+ charr);
//         break;
//     default:
//         console.log('Not vowel char:'+ charr);
// }
/////////////////////////////////////////////
///////////////////////////////////////////////////////
// Question 17:

//switch(true) → ودي خدعة مشهورة: نخلي switch يشتغل زي if else.
// var a=Number(prompt("Enter the first number:" ));
// var b=Number(prompt("Enter the second number:" ));

// switch(true){
//     case(a>b):
//         console.log("The maxiumum number is the first:" + a);
//         break;

//     case(b>a):
//         console.log("The maxiumum number is the second:" + b);
//         break;

//     default:
//         console.log("The maxiumum number is both");

// }
///////////////////////////////////////////////////////
// Question 18:
// var x=Number(prompt("Enter the second number:" ));

// switch(true){
//     case(x%2===0):
//         console.log("The number is even:" + x);
//         break;

//     case(x%2!=0):
//          console.log("The number is Odd:" + x);
//         break;

//     default:
//         console.log("The number is Undefined");
// }
///////////////////////////////////////////////////////
// Question 19:
// var x=Number(prompt("Enter the second number:" ));

// switch(true){
//     case(x>=0):
//         console.log("The number is Positive:" + x);
//         break;

//     case(x<0):
//          console.log("The number is Negative:" + x);
//         break;

//     default:
//         console.log("The number is Undefined");
// }
///////////////////////////////////////////////////////
// Question 20:
// let num1 = Number(prompt("Enter first number:"));
// let num2 = Number(prompt("Enter second number:"));
// let op = prompt("Enter operator (+, -, *, /):");

// switch (op) {
//   case "+":
//     console.log("Result = " + (num1 + num2));
//     break;
//   case "-":
//     console.log("Result = " + (num1 - num2));
//     break;
//   case "*":
//     console.log("Result = " + (num1 * num2));
//     break;
//   case "/":
//     if (num2 !== 0) {
//       console.log("Result = " + (num1 / num2));
//     } else {
//       console.log("Error! Division by zero.");
//     }
//     break;
//   default:
//     console.log("Invalid operator!");
// }