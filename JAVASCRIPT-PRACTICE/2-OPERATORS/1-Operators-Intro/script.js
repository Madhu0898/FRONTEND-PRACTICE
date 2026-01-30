//OPERATORS:

//All Operators returns a value.
//Any operation on NaN results into NaN only.

//-----------------------------------------------

//Operators are Mainly 3 Types

// 1. Binary
// 2. Uninary
// 3. Tenary

//----------------------------------------------

// 1.  Binary using Arthmatic Operators :
//-------------------------------------------


// + Operator using two strings.

//   let fname = "madhu";
//   let lname = "sudhan";
//   let fullname = fname + lname;
//   console.log(fullname);
//   console.log(Object(fullname));

//===================================================================================

// Basic Maths Operators with two String numbers (-,*,/,%,**,+).

// let num3 = "10";
// let num4 = "30";
// console.log(num3 - num4);
// console.log(num3 * num4);
// console.log(num4 / num3);
// console.log(num4 % num3);
// console.log(num3 ** (num4 / num3));
// console.log(num3 + num4);

//  In the above case Only, binary "+" will behave like this, because when we are going to convert a number or number in string with a String it will Concat only (concat means attach with the value.) in above case in line 8 we get Out put is 1030.
// All other operators will always convert their operands to numnbers.
//=============================================================================================================================

// Using Binary (+) Operator between one Number operand and one string Operand.

    //   let A = 10;
    //   let B = "30";
      
    //   console.log(A + B);
    //   console.log(A - B);
    //   console.log(A * B);
    //   console.log(B / A);
    //   console.log(A % B);
    //   console.log(A ** (B/A));
      
//Op= 1030 (Both will concatinate because, When we perform + operator B/W one string & one number. the number will convert into string. )

//=========================================================================================================================================

// let num1 = 10;
// let num2 = 6;
//       console.log("Addition :", num1 + num2);
//       console.log("Substraction :", num1 - num2);
//       console.log("Multiplication :", num1 * num2);
//       console.log("Division :", num1 / num2);
//       console.log("Remainder :", num1 % num2);
//       console.log("Exponention :", num1 ** num2);
//       console.log("Square root :", (num1 + num2) ** (1 / 2));
//       console.log("cube root :", (num1 + num2 + 11) ** (1 / 3));
//       console.log("Fourth rooth :", (num1 + num2) ** (1 / 4));

//In result for division 6 is repeating to avoid repeating The number we use tofixed()

//tofixed(Number of digits after the decimal point. Must be in the range 0 - 20, inclusive.)
//Tofixed gives OP has string.(Returns a string representing a number in fixed-point notation.)
// let divisionresult = num1 / num2;
// console.log(divisionresult.toFixed(2));

// ==============================================================================================

// Below are some Interview Questions of Binary Operators can you Guess the answers.

// console.log(10 + "10");
// console.log(10 -"10");
// console.log("Madhu" + 143);
// console.log("Madhu" - 143);
// console.log(50 + "fifty");
// console.log("20" + "20");
// console.log(20 *"20");
// console.log(20 + 20);
// console.log(NaN ** 0);
// console.log(1+4+"3");
// console.log("1"+4+3);
// console.log(1+(2*5)/2-(10%2));
// console.log(2**2**3);
// console.log(10 + 5 + true);
// console.log(10 + "5" + false);
// console.log("10" / "5" + false);
// console.log("10" / "5" + "px");
// console.log("\n\t" - 5 + "1");
// console.log(" -10" - 5 + "1");
// console.log(null + 10);
// console.log(undefined + 10);


//=========================================================================================
//=========================================================================================

// JS Special Operators

// console.log(10);
// console.log(+10);
// console.log(-10);
// console.log("10");

//=========================================================================================

// 2.  Uninary using Arthmatic Operators :
//-------------------------------------------

//Converting a String into a number.

// let x = "10";
// console.log(+"10");
// console.log(typeof x);
//=========================================================================================

//Converting string into number using UNINARY + .
//------------------------------------------------

// console.log(+"10");
//console.log(10 + +"20");
// console.log(+"suresh");
// console.log(+"");
// console.log(+" ");

// let maths =+"80", social =+"40", english =+"60";
// console.log(maths + social + english);

// let maths ="80", social ="40", english ="60";
// console.log(maths + social + english);
// console.log(+maths + +social + +english);

//--------------------------------------------------------------------

//Converting string into number using Number in-built function .
//----------------------------------------------------------------

// console.log(Number("10"));
// console.log(Number("suresh"));
// console.log(Number(""));
// console.log(Number(" "));

// let maths1 ="80", social1 ="40", english1 ="60";
// console.log(maths1 + social1 + english1);
// console.log(Number(maths1) + Number(social) + Number(english1));

//=========================================================================================
//========================================================================================

//3. Assignment operators.

//It returns a value.
//-----------------------


// let a = 10;
// let b = 5;
// let result;

// console.log(result = a - b);
// console.log(result);
//-------------------------------

//Normal Assignment:
//-------------------

// let a,b,c,d;
// a=10;
// b=10;
// c=10;
// d=10;
// console.log(a,b,c,d);

//------------------------

//Chaining Assignment:
//---------------------

// let a,b,c,d;
// a=b=c=d=10; 
// console.log(a,b,c,d);
//----------------------------

//Normal Assignment:
//------------------
// let a,b,c;
// c=2 * 2 +3;
// a = c;
// b = c;
// console.log(a,b,c);
//------------------------

//Chaining Assignment:
//---------------------

// let a,b,c;
// a = b = c = 2 * 2 + 3;
// console.log(a,b,c);

//-------------------------------------------------------

//normal Form
//----------

// let a = 50;
// a = a + 1;
// console.log(a);


//Modify-in-place operators IN ASSIGNMENT OPERATORS :
//=================================================

// Addition Assigment Operator :
//------------------------------
// let a=50;
// a +=1;
// console.log(a);
//---------------------

// Substraction Assigment Operator :
//----------------------------------
// let a=50;
// a -=1;
// console.log(a);
//---------------------

//Multiplication Assigment Operator :
//-----------------------------------
// let a=50;
// a *=1;
// console.log(a);
//---------------------

//Division Assigment Operator :
//------------------------------
// let a=50;
// a /=1;
// console.log(a);
//---------------------

//Remainder Assigment Operator :
//------------------------------
// let a=50;
// a %=1;
// console.log(a);
//---------------------

//Exponentation Assigment Operator :
//------------------------------
// let a=50;
// a **=1;
// console.log(a);
//---------------------

//SHORT-HAND operators :
//--------------------------

// let a = 5;

// a += 1;
// console.log(a);

// a -= 1;
// console.log(a);

// a *= 2;
// console.log(a);

// a /= 2;
// console.log(a);

// a %= 2;
// console.log(a);


// a **= 2;
// console.log(a);

//-------------------------------

//PRE-INCREMENT : IT INCREASES ONLY ONE VALUE FOR GIVEN VALUE.
//--------------
//Prefix returns the new value while the posrfix returns the old value.

// let a = 10;

// console.log(++a);

// console.log(a);

//-------------------------------


//POST-INCREMENT : IT INCREASES ONLY ONE VALUE FOR GIVEN VALUE.
//--------------
//Prefix returns the new value while the posrfix returns the old value.

// let a1 = 10;

// console.log(a1++);

// console.log(a1);


//PRE-DECREMENT : IT DECREASES ONLY ONE VALUE FOR GIVEN VALUE.
//--------------
//Prefix returns the new value while the posrfix returns the old value.

// let a = 10;
// console.log(--a);
// console.log(a);

//-------------------------------

//POST-DECREMENT : IT DECREASES ONLY ONE VALUE FOR GIVEN VALUE.
//--------------
//Prefix returns the new value while the posrfix returns the old value.

// let a1 = 10;
// console.log (a1--);

// console.log(a1);

//NOTE: THESE PRE-INCREMENT,PRE-DECREMENT,POST-INCREMENT AND POST-DECREMENT.
// WE CAN ONLY APPLY ON VARIABLES, BUT NOT ON VALUES DIRECTLY.
//------------------------------------

//=============================================================================================

//COMMA OPERATOR
//--------------

//WE USE IT VERY RARELY

// ALLOWS US TO EVALUATE MULTIPLE EXPRESSIONS IN A SINGLE STATEMENT,RETURNING THE RESULT OF THE LAST EXPRESSION.

// let x = (3,5,7);
// console.log(x);

//-------------------

// let i=2;
// let j=3;
// let result = (i++, j--);
// console.log(i,j,result);

//==============================================================================================================

//SOME FUNNY OPERATIONS



// console.log(0.1 + 0.1);
// console.log((0.1 + 0.2).toFixed(2));


