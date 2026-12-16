// 1-masala

// 1-usul funksiyasiz
// let arr = [15, 29, 3, 97, 45]
// let arr1 = [9, 162, 51, 74]

// 2-usul funksiyali
// function Summ(arr, arr1) {
//     let abs = arr.concat(arr1)

//     for (let i = 0; i < abs.length - 1; i++) {
//         for (let j = 0; j < abs.length - 1; j++) {
//             if(abs[j] > abs[j + 1]) {
//                 let result = abs[j]
//                 abs[j] = abs[j + 1]
//                 abs[j + 1] = result
//             }
//         }
//     }
// 2-usulga tegishli faqat return qismi
//   return abs
// }


// 1-usul funksiyasiz
// console.log(abs);

// 2-usul funksiyali
// console.log(Summ([15, 29, 3, 97, 45], [9, 162, 51, 74]));




// 2-masala

// function toArray(obj) {

// 1-usul
// return Object.entries(obj)

// 2-usul
// return Object.keys(obj).map(key => [key, obj[key]])
// }

// console.log(toArray({a: 1, b: 2}));
// console.log(toArray({shrimp: 15, tots: 12}));
// console.log(toArray({}));



// 3-masala

// function concat(...arr) {
// return arr.flat()
// }

// console.log(concat([1, 2, 3], [4, 5], [9, 6]));
// console.log(concat([24, 1, 97], [11, 0, 46, 7], [3]));
// console.log(concat([4,  4,  3,  9]));




// 4-masala

// function removeLeadingTrailing(str) {
//     return String(Number(str))
// }

// console.log(removeLeadingTrailing("230.000"));
// console.log(removeLeadingTrailing("0012.00"));
// console.log(removeLeadingTrailing("009"));
// console.log(removeLeadingTrailing("03.1400"));



// 5-masala

// function commonElements(arr, arr1) {
// let result = []

// for (let i = 0; i < arr.length; i++) {
//     for (let j = 0; j < arr1.length; j++) {
//        if(arr[i] === arr1[j] && !result.includes(arr[i])) {
//         result.push(arr[i])
//        }
//     }
// }
// return result
// }

// console.log(commonElements([-1, 2, 5, 3, 9], [8, 9, 4, 6, 7]));
// console.log(commonElements([9, 8, 7, 6, 3], [-1, 8, 11, 3, 6]));
// console.log(commonElements([2, 4, 6, 8], [1, 3, 5, 7, 9]));
// console.log(commonElements([1, 3, 3, 4, 4, 5, 8], [2, 3, 4, 9, 5]));



// 6-masala

// function encrypt(str) {
//     let result = ""
//     let characters = {
//         a: "0",
//         u: "3"
//     }

//     for (let i = str.length - 1; i >= 0; i--) {
//         if (characters[str[i]]) {
//             result += characters[str[i]]
//         } else {
//             result += str[i]
//         }
//     }
//     return (result + "aca")
// }

// console.log(encrypt("banana"));
// console.log(encrypt("karaca"));
// console.log(encrypt("burak"));
// console.log(encrypt("alpaca"));



// 7-masala

// function lets(haystack, needle) {
// let result = ""

// for (let i = 0; i < haystack.length; i++) {
//     if(!haystack.includes(needle)) {
//         result = "-1"
//     } else {
//         result = "0"
//     }
// }
// return result
// }

// console.log(lets("know", "nows"));
// console.log(lets("sadbutsad", "sad"));
// console.log(lets("hello", "lo"));



// 8-masala

// function bbs(str) {
// let count = 0


// for (let i = str.length - 1; i >= 0; i--) {
//     if(str[i] !== " ") {
//         count += str[i].length
//     } else if(count > 0) {
//         break
//     }
// }
// return count
// }

// console.log(bbs("   fly  me  to   the  moons   "));



// 9-masala

// function mms(str) {
// let result = ""

// for (let i = 0; i < str.length; i++) {
//     if(str[i] !== " ") {
//         result += str[i]
//     } 
// }
// return result
// }

// console.log(mms("osmondagi bolalar"));
