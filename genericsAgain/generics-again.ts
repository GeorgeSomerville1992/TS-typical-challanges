// I don't know what I want but I know how to get it...

function convertToArrayAny(input:any){
  return [input.toUpperCase()];
}

convertToArrayAny(2);
// above will fail because we don't have toUpperCase on a number and any type

function convertToArrayNumber(input: number | string): number[] {
  // thorws because ts understands ou cant do .toUpperCase on a number
  // return [input.toUpperCase()];

  return [input];

}

convertToArrayNumber(2);
convertToArrayNumber('hello');

const stringArrayy = convertToArrayGeneric<string>('hello');
const numberArrayy = convertToArrayGeneric<number>(123);
const objectArrayy = convertToArrayGeneric<{ name: string }>({ name: 'John' });

// fail - we are turn number 
// input: number | string if we change the type here this will be a problem
// as we will need to cope for all types... 

// solution - generics

// T we are SPECIFYING A RELATION BETWEEN THE INPUT AND RETURN VALUE
function covertToArrayGeneric<T>(input: T): T[] {
  return [input];
}

/* function covertToArrayGeneric(input: T): T[]
  we get lint failing as we haven't specied what T is..
  We need to put this infron of the function name to say this is a generic
  function covertToArrayGeneric<T>(input: T): T[] {

  T is usually short hand for TYPE
  but that is what this <T> is doing it;s just a prefix

  // so with generics we are always tyring to codeify a relationship
  // in this case it's between the input and the return value
*/
// always specify with type and parmaters,,

// next example 


const getIndexOfArrayItem = <T>(array: T[], arrayItem: T) => {
  // T needs to be of the same type of T[]
  return array.findIndex((item) => item === arrayItem);
}

// dont need to specify a return value here because TS can infer it

const arr = [55, 99, 77];
getIndexOfArrayItem(arr, 99);

// we type this by cofiying a relationship between the two parimiters

// example three =========

// take two inuts and put in an arry... 

const createArrayPairAny = (input1, input2) => {
  return [input1, input2];
  // by default the type this is any. We don't want this.
}

// two different inputs, but the are not the same type as each other
// but what we return, there is a relationship - so we can codify a Return type
const createArrayPairGeneric = <T, K>(input1: T, input2: K): [T, K] => {
  return [input1, input2];
}

createArrayPairGeneric("hello", 123);

const convertToArrayRestrict = <T extends number | string>(input: T): T[] => {
  return [input];
}

convertToArrayRestrict("hello");
convertToArrayRestrict(123);

// incorect as we can only extend number or string
convertToArrayRestrict({});