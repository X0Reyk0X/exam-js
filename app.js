// const arr = [1, 2, 3, 4, 2];

// const findDuplicate = (array) =>{
//     const arr = [];

//     for (let i = 0; i<=array.length-1; i++){
//         if(arr.includes(array[i])){
//             console.log(array[i]);
//         }else{
//             arr.push(array[i]);
//         }
//     }
// }
// findDuplicate(arr);

// ---- task 2 ----

// const text = "racecar";

// const reverseText = text.split("").reverse().join("");

// if(text === reverseText){
//     console.log(true);
// }else{
//     console.log(false);
    
// }

// ---- task 3 ----

// const text1 = "listen".split("").sort().join("");
// const text2 = "silent".split("").sort().join("");
// if(text1===text2){
//     console.log(true);
// }else{
//     console.log(false);
// }

// ---- task 4 ----

// const number = 15;

// for(let i = 1; i<= number; i++){
//     if(i%3===0 && i%5===0){
//         console.log("FizzBuzz");
//     }else if(i%5 === 0){
//         console.log("Buzz");
//     }else if(i%3===0){
//         console.log("Fizz");
//     }else{
//         console.log(i);  
//     }
// }


// ---- task 5 ----

// const arr = [5, 1, 8, 10, 7];
// let largeNumber = 0;
// let secondLargeNumber = 0;

// for (let i =0; i<=arr.length-1; i++){
//     if(arr[i]>largeNumber){
//         secondLargeNumber = largeNumber;
//         largeNumber=arr[i]; 
//     }else if(arr[i]>secondLargeNumber){
//         secondLargeNumber=arr[i]
//     }
// }
    
//     console.log(secondLargeNumber);
//     console.log(largeNumber);

// ---- task 6 ----

// const arr = [1, [2, [3, 4], 5]];
// let flatArr = []
// for (let i= 0; i<=arr.length-1; i++){
//     if(typeof(arr[i])=== "object"){
//         flatArr = flatArr.concat(arr[i])
//     }else{
//         flatArr.push(arr[i])
//     }
// }
// console.log(flatArr);

// --- task 7(eliye bilmedim) ----



// const arr = [1, 2, 2, 3, 3, 4]

//     const arr2 = [];

//     for (let i =arr.length-1; i>=0; i--){
//         if(arr2.includes(arr[i])){
//             arr.splice(i,1);
//         }else{
//             arr2.push(arr[i]);
//         }
//     }    
// console.log(arr);

// ---- task 8 ----

// const  text = "javascript";

// const mostFrequentCharacter = (text) =>{
//     text = text.split("");
//     console.log(text);
//     let text2 = [];
//     let result;
//     for (let i=0; i<=text.length; i++){
//         if(text2.includes(text[i])){
//             result = text[i];
//         }else{
//             text2.push(text[i]);
//         }
//     }
    
//     console.log(result);
    
// }

// mostFrequentCharacter(text);

// ---- task 9 ----

// const arr = [1,2,3,5];

// const missingNumber = (array)=>{
//     let number = array[0]
//     for(let i = 0; i<= array.length-1; i++){
//         if(array[i]===number+i){

//         }else{
//             console.log(number+i);
            
//         }
//     }
// }
// missingNumber(arr);

// ---- task 10 ----

// const arr = [1,2,3,4,5];
// const  k = 2;

// for(let i =1; i<=k; i++){
//     let memory = arr.pop();
//     arr.unshift(memory);
// }

// console.log(arr);

// ---- task 11 ----


// const chunk = (array, count) =>{
//     let result = [];
//     let memory = [];
//     for(let i =0; i<=array.length-1; i=i+count){
//       memory = array.slice(i,i+count)
//       result.push(memory);
//     }
//     console.log(result);
    
// }


// chunk([1,2,3,4,5,6],2)


// or


// const chunk = (array, count) =>{
//     let result = []
//     while(array.length> 0){
//        result.push(array.splice(0, count))
//     }

//     console.log(result);
    
// }
// chunk([1,2,3,4,5,6,8],2)


// ---- task 12 ----


// const numberArr1 = [1, 2, 3, 4];
// const numberArr2 = [3, 4, 5, 6];
// const result = numberArr1.filter((elem)=>{
//     return numberArr2.includes(elem);
// });

// console.log(result);


// ---- task 13 ----