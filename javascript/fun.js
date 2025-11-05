// function Vowel(n){
//     count_v = 0;
//     for(const char of n){
//         if(char==='a'||char==='e'||char==='i'||char==='o'||char==='u'){
//             count_v+=1;
//         }
//     }
// return count_v ;
   
// }

//arrow fun for upper function 
// const v= (n)=>{
//     count_v = 0;
//     for(const char of n){
//         if(char==='a'||char==='e'||char==='i'||char==='o'||char==='u'){
//             count_v+=1;
//         }
//     }
// return count_v ;
   
// }


// let n= prompt("enter the word");
// let x = v(n)
// console.log(x)

//filter out of the marks of students that scored 90+
// let arr=[87,93,64,99,86]
// const marks = arr.filter((val)=>{
//    return val>90;

// }
// )

// console.log(marks)

//take array input from user and use reduce method
let n = prompt("enter the size");

let arr=[];
for (let i =1; i<=n; i++){
arr[i-1]=i;

}
console.log(arr);

const sum= arr.reduce((res,curr)=>{
    return res+curr
})
console.log(sum)

const mul = arr.reduce((res,curr)=>{
    return res * curr
})
console.log(mul )