//check palindrom
function checkPalindrom(input:string){

const output = (inputString:string)=> inputString.split('').reverse().join('');

if(input===output(input)){
    console.log("It is a palindrom");
}
else{
    console.log("It is not");
}
}
checkPalindrom("racecar");

//find duplicate character
function findDuplicate(input:string){
    let myset:Set<string> = new Set();
    let duplicateSet:Set<string> = new Set();
    for( let ch of input){
        if(myset.has(ch) && !duplicateSet.has(ch)){
           duplicateSet.add(ch);
        }
        myset.add(ch);
    }
    console.log([...duplicateSet].join(''));
}
findDuplicate("puussshkarrr");


//count character
function countCharacter(input:string){
    let map:Record<string,number>={};

    for(let ch of input){
        map[ch] = (map[ch]||0)+1;
    }
    console.log(map);
    return map;
}
countCharacter("puusshhhkar");
// first non repeat character
function firstNonRepeatCharacter(input:string){
    
    let charMap:Record<string,number> = countCharacter(input);

    for(let key of input){
        if(charMap[key] ==1){
            console.log(key);
            return;
        }
    }
}
firstNonRepeatCharacter("puusshhhkar");

//Find all pairs in an array whose sum = target
function allPairTargetSum(input:number[], target:number){
    let output:number[][] = [];
    //[2,7,9,11], 11
    let myset:Set<number> = new Set();
    for(let each of input){
        let complement = target-each;
        if(myset.has(complement)){
            output.push([each, complement]);
        }
        myset.add(each);
    }
    return output;
}
console.log(allPairTargetSum([2,7,9,11],11));
//two sum
function twoSumGetIndex(input:number[],target:number){
    let map= new Map<number,number>();
    for(let i=0;i<input.length;i++){
        let complement = target-input[i];
        if(map.has(complement)){
            return [map.get(complement),i];
        }
        map.set(input[i],i);
    }
}
console.log(twoSumGetIndex([2,7,9,11],11));
//rotate array by k position

function rotateArrayByPosition(input:number[], rotate:number){
    let n = input.length;
    rotate = rotate%n;
    rotateArray(input,0,n-1);
    rotateArray(input,0,rotate-1);
    rotateArray(input,rotate,n-1);
}
function rotateArray(input:number[], start:number,end:number){
    while(start<=end){
        [input[start],input[end]] =[input[end],input[start]]; 
        start++;
        end--;
    }
    return input;
}
console.log(rotateArrayByPosition([1,2,3,4,5,6],2));

//longest substring without repeating character

//sort array of string based on the int at last
function sortArrayBasedOnInt(input:string[]){
    const output = input.map((each)=>{
        const numbers = Number(each.charAt(each.length-1));
        const stringPart = each.slice(0,-1);
        return {numbers,stringPart}
    }).sort((a,b)=>a.numbers-b.numbers)
    .map(each=> each.stringPart);
    console.log(output);
}
sortArrayBasedOnInt(["Chetan1", "John0", "Amit4", "Raju2"]);

//sort map by keys or values
function sortMapByKeysValues(){
    let input:Map<number,string> = new Map([[3,"a"],[1,"b"],[2,"e"]]);
    const sortByKey = new Map([...input.entries()].sort((a,b)=>a[0]-b[0]));
    console.log(sortByKey);
    const sortByValues = new Map([...input.entries()].sort((a,b)=>a[1].localeCompare(b[1])));
    console.log(sortByValues);
    for(let [key,value] of sortByKey){
        console.log(key+" : "+value);
    }
    sortByValues.forEach((value,key)=>console.log(key+" : "+value));
}
sortMapByKeysValues();

//print character according to int
function generateOutput(input:string){
    let output:string = '';
    let ch = '';
    for(let i=0;i<input.length;i++){
        if(i%2==0){
            ch = input.charAt(i);
        }
        else{
            let counter = Number(input[i]);
            output+=ch.repeat(counter);
        }
    }
    console.log(output);
}
generateOutput("a2b3c4");

//sort character based on frequency
function sortCharacterBasedOnFrequency(input:string){
    let mapRecord = new Map<string,number>();

    for(let ch of input){
        mapRecord.set(ch, (mapRecord.get(ch)||0)+1);
    }
    const outPutMap = new Map([...mapRecord].sort((a,b)=>b[1]-a[1]));
    let output = '';
    for(let [key,value] of outPutMap){
        output+=key.repeat(value);
    }
    console.log(output);
}
sortCharacterBasedOnFrequency("tree");

//balanced parenthesis
function balancedParenthesis(input:string){
let parenthesis:Record<string,string>={
    ')':'(',
    '}':'{',
    ']':'['
}
let output:string[] = [];
for(let each of input){
    if(each==='('|| each ==='{' || each ==='['){
        output.push(each);
    }
    else if (each in parenthesis) {
            if (output.length === 0 || output.pop() !== parenthesis[each]) {
                console.log("It is not balanced");
                return false;
            }
        }
}
if(output.length===0){
    console.log("It is balanced");
}
return output.length ===0;
}