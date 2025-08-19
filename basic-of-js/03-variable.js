/**                                               
 * Features                 | var         |   let         |     const
 * Scope                    | Function    |   Block       |     Block
 * Reassignable             | Yes         |    Yes        |     No
 * Redeclaration            | Yes         |    No         |     No
 * Hoisting                  | Yes         |    Yes(NI)    |     Yes(NI)
 * 
 * NI-->Not Initialized
 * 
 * For let and const-->Hoisting is allowed but
 * uninitialized means it lead to temporal daed zone
 * 
 */
//automatically-->used 
a =10;
b= 20;
console.log(a);
console.log(b);
//var -->uesd upto version Es-5
 var a1=35;
 var b2=55;
 console.log(a1);
 console.log(b2);
  //let -->used from 
  let num1="max";
  let age=18;
  console.log(num1);
  console.log(age);
  //const--->used from version Es-6
  const PI=3.15;
  const API_KEY="asgdtfefvasdjfhg@124567856$"
  console.log(PI);
  console.log(API_KEY);
  /**
   * Most frequently used variable in javascript is const
   */
