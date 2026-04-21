// //first non repeat character in a string
// const inputStr:string = "automation";
// let  mymap: Map<string,number> = new Map();
// for (let ch of inputStr) {
//     mymap.set(ch, (mymap.get(ch) ?? 0) + 1);
// }
// let firstNonRepeat: any = [...mymap.keys()].find(key=>mymap.get(key)==1)??null;
// console.log(firstNonRepeat);

// //--------------------------------
//remove duplicate
// let duplicate: number[] = [4,4,5,5,6,6,1,1,7,1,7];
// let myset: Set<number> = new Set(duplicate);
// console.log(myset);

// //-----------------------

// //move zero to end 
// let myarr:number[] = [1,0,3,0,5,0];
// let left:number = 0;
// let right:number = myarr.length-1;
// for(let every of myarr){
//     if(every!=0){
//         myarr[left++] = every;
//     }
// }
// while(left<=right){
//     myarr[left++] = 0;
// }
// console.log(myarr);

// //--------------------------------
// //reverse first and last word of a string
// let inputString: string = "pushkar loves testing";
// const words: string[] = inputString.split(" ");

// // Helper function to keep it DRY (Don't Repeat Yourself)
// const reverseStr = (str: string) => str.split('').reverse().join('');

// if (words.length > 0) {
//     // Reverse the first word
//     words[0] = reverseStr(words[0]!);

//     // Reverse the last word (only if it's different from the first)
//     if (words.length > 1) {
//         words[words.length - 1] = reverseStr(words[words.length - 1]!);
//     }
// }

// console.log(words.join(' ')); // "rakhsup loves gnitset"

// //--------------------------
// //find duplicate element in array
// let inputDuplicate: number[] =[1,2,3,4,2,3,5];
// let output:number[] = [];
// let seen:Set<number> = new Set();

// for(let every of inputDuplicate){
//     if(seen.has(every)){
//         output.push(every);
//     }
//     else{
//         seen.add(every);
//     }
// }
// console.log(output);

// //---------------------------
// //check string anagram
// let inputstr1 :string = "silent";
// let inputstr2:string ="listen";

// let input1 = inputstr1.split('').sort().join('');
// let input2 = inputstr2.split('').sort().join('');

// if(input1===input2){
//     console.log("They are anagram");
// }else{
//     console.log("They are not");
// }

// //------------------
// //flatten array
// function flattenArray(arr:any[]):any[]{
// let inputArray:any = [1, [2, [3, 4], 5], 6];
// let outputArray:number[] = [];
// for(const item of inputArray){
//     if(Array.isArray(item)){
//         outputArray.push(...flattenArray(item));
//     }
//     else{
//         outputArray.push(item);
//     }
// }
// return outputArray;
// }

// let inputString:string = 'aabbcdde';
// let mymap:Map<string,number> = new Map();
// for(let ch of inputString){
//     mymap.set(ch,(mymap.get(ch)||0)+1);
// }
// for(let [key,value] of mymap){
//     if(mymap.get(key)===1){
//         console.log(key);
//         break;
//     }
// }
// function flattenArray(inArray:any[]):any[]{
//     const input = [1, [2, 3], [4, [5, 6]]];
//     const output=[];
//     for(let ch of input){
//         if(Array.isArray(ch)){
//             output.push(...flattenArray(ch));
//         }
//         else{
//             output.push(ch);
//         }
//     }
//     return output; 
// }


// const names: string[] = ["Pushkar", "Amit", "Ankit", "Rahul"];
// let outputfilter:string[]=[];
// outputfilter = names.filter(eachName=>eachName.startsWith('A')).map(each=>each.toUpperCase())
//                 .sort();
// console.log(outputfilter);

// const map: Record<string,string> = {
//         ')': '(',
//         '}': '{',
//         ']': '['
//     };
// let input:number[] = [1,1,2,2,2,4,4,4,4];
// let mymap:Map<number,number> = new Map();
// for(let i of input){
//     mymap.set(i,(mymap.get(i)??0)+1);
// }
// let output:number[] = [...mymap.values()];
// const max = Math.max(...output);
// const min = Math.min(...output);
// console.log(output);
// console.log(max+"            "+ min+"          "+ (max+min));

// type user={
//     name:string,
//     status:'active'|'inactive',
//     age:number
// }
// const allUsers:user[]=
// [
//   { "name": "A", "status": "active", "age": 25 },
//   { "name": "B", "status": "inactive", "age": 30 },
//   { "name": "C", "status": "active", "age": 22 }
// ]
// async function getUser(allUser:user[]):Promise<string[]>{

//     const filteredUser = allUser.filter(a=>a.status==='active')
//                             .sort((a,b)=>a.age-b.age).map(x=>x.name);
//     return filteredUser;
// }
// let x:number = Number.NEGATIVE_INFINITY;

// const nums: number[] = [2, 7, 11, 15];
// const target: number = 9;

// function twoSum(nums: number[], target: number): number[] {
//     const seen = new Map<number, number>();

//     for (let i = 0; i < nums.length; i++) {
//         const complement = target - nums[i];

//         // 1. Check if the "partner" number was already seen
//         if (screenLeft.has(complement)) {
//             return [seen.get(complement)!, i];
//         }

//         // 2. If not, "remember" this number and its index
//         seen.set(nums[i], i);
//     }

//     return []; // No solution found
// }

// console.log(twoSum(nums, target));

// const myPromise = new Promise<string>((resolve, reject) => {
//   const success = true;
//   if (success) resolve("Data received!");
//   else reject("Data failed!");
// });

// myPromise
//   .then((result) => {
//     console.log(result); // Runs on success
//   })
//   .catch((error) => {
//     console.error(error); // Runs on failure
//   })
//   .finally(() => {
//     console.log("Done"); // Always runs
//   });
// const input:string = 'aabbcddbe';
// let map:Record<string,number>={};

// for(let ch of input){
//     map[ch] = (map[ch] ||0)+1;
// }
// console.log(map);

// for(let ch of input){
//     if(map[ch]==1){
//         console.log(ch);
//         break;
//     }
// }

// callback function
function greet(name:string,callback:(msg:string)=>void){
    const message = 'Hello '+name;
    callback(message);  
}
function print(msg:string){
    console.log(msg);
}
greet("pushkar", print);


//comparison of array
// const arr1 = [1, 2, 3];
// const arr2 = [1, 2, 3];

// const isEqual = arr1.length === arr2.length && 
//                 arr1.every((value, index) => value === arr2[index]);

// console.log(isEqual); // true