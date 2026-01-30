//COMPARISION OPERATORS :
// //--------------------

//( ==, !=, ===,!==, >, >=, <, <= .)

//Comparision Operators will always return a Boolean Value ( T /F ).


// THERE ARE 8 COMPARISION OPERATORS

//RELATIONAL OPERATORS ARE FOUR ==> ( >, >=, <, <=)

//EQUALITY AND INEQUALITY ARE TWO ==> ( ==, !=)

// STRICT EQUALITY AND STRICT INEQUALITY ==> ( ===, !==)

//---------------------------------------------------------------------

//Number Comparision :
//--------------------

// console.log(1 < 4); //T
// console.log(1 > 5); //F
// console.log(5 > 5);  //F
// console.log(5 == 5);  //T
// console.log(5 <= 5);  //T
// console.log(4 >= 1);  //T
// console.log(10 != 8);  //T
// console.log(6 == 6);  //T

//---------------------------------

//STRING COMPARISION :
//--------------------

//COMPARE THE FIRST CHARACTER OF BOTH STRINGS.
//IF THEY ARE EQUAL THEN CHECK THE NEXT CHARACTER IN THE ORDER.
//REPEAT UNTIL THE LAST CHARACTER.
//IF BOTH STRINGS END AT THE SAME LENGTH, THEN THEY ARE EQUAL, OTHERWISE THE LONGER STRING I GREATER.
// JAVASCRIPT FOLLOWS THE UNICODE TRANSFORMATION FORMAT-16(UTF-16) TO REPRESENT THE CHARACTERS VALUE.
// //Every character will have a unicode. LIKE 
// A=65, B=66,......., Y=89, Z=90.
// a=97, b=98,......., y=121, z=122.
//JS doesnot perform type coerion for the dame data types.

// console.log("Crocodile" > "Parrot");    //F
// console.log("A" > "Z");   //F
// console.log("Suresh" > "Surya");   //F

// console.log("Kangu" > "Kanguva"); //F
// console.log("crocodile" > "Parrot");    //T
// console.log("a" > "Z");   //T
// console.log("suresh" > "Surya");   //T

//--------------------------------------------------------------------------------

//COMPARISION OF DIFFERENT DATATYPES:
//-----------------------------------

//When Comparing different dta types, JS convert the values to numbers.
//This process is called Type Coercion.

// console.log("1" > 4);  //F
// console.log(10 > false);  //T
// console.log("hii" == true); //F
// console.log("1" == true);  //T  //F
// console.log("1" == null);  //F
// console.log(1 > "suresh");  //F
// console.log("1" > undefined);  //F

//---------------------------------------------


//Equality Of different dtata types :
//---------------------------------

//Equality perform Type coercion for different data types.

// console.log(0 == false); //T
// console.log("" == false);  //T
// console.log("143" == 143);    //T
// console.log('suresh' == 'suresh');   //T
// console.log("0.0" == 0);   //T
//----------------------------------------------
//STRICT Equality Of different dtata types :
//---------------------------------

//If two values are same datatypes then STRICT Equality becomes true.
//Strict Equality doenot perform Type coercion, because it sees only same datatype present or not.

// console.log(0 === false); //F
// console.log("" === false);  //F
// console.log("143" === 143);    //F
// console.log('suresh' === 'suresh');   //T
// console.log("0.0" === 0);   //F

//--------------------------------------------------------

//INEquality Of different dtata types :
//---------------------------------

//INEquality perform Type coercion for values in diferent data types.

// console.log(0 != false); //F
// console.log("" != false);  //F
// console.log("143" != 143);  //F

//-------------------------------------------------------

//STRICT INEquality Of different dtata types :
//---------------------------------

//If two values are same datatypes then STRICT INEquality becomes true.
//Strict INEquality doenot perform Type coercion, because it sees only same datatype present or not.

// console.log(0 !== false); //T
// console.log("" !== false);  //T
// console.log("143" !== 143);  //T

//-------------------------------------------------

// NaN (Not a Number) :
//-------------------

//NaN is Not Equal to any value , including itself.



// console.log(1 >= NaN);   //F
// console.log(1 > NaN);   //F
// console.log(1 < NaN);   //F
// console.log(1 <= NaN);   //F
// console.log(1 == NaN);   //F
// console.log(NaN > NaN);   //F
// console.log(NaN >= NaN);   //F
// console.log(NaN < NaN);   //F
// console.log(NaN <= NaN);   //F
// console.log(NaN == NaN);   //F
// console.log(NaN === NaN);   //F
// console.log(NaN != NaN);   //T
// console.log(NaN !== NaN);  //T

//----------------------------------------

//EQUALITY OPERATOR WITH NULL & UNDEFINED :
//------------------------------------------

//Equality check will not convert them into numbers
// null and undefined are equal to rach other but not to anything else  when an equality check is performed.
// null and undefined are equal without any conversions, and don't equal anything else.

// console.log(0 == null);    //F
// console.log(null > 0);    //F
// console.log(null == 0);    //F
// console.log(null >= 0);    //T
// console.log(null == undefined);    //T
// console.log(undefined == null);    //T
// console.log(null === undefined);    //F

// console.log(undefined > 0);  //F
// console.log(undefined == 0);  //F
// console.log(undefined >= 0);  //F

//----------------------------------------------




