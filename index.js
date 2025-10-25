// 1-masala 


// function ann(str) {
//   let strin = [];
//   let hozircha = "";
//   let ikki = [];
//   for (let i = 0; i < str.length; i++) {
//     hozircha += str[i];
//     strin[strin.length] = hozircha;
//   }

//   for (const element of strin) {
//     let bir = "";
//     for (let j = element.length - 1; j >= 0; j--) {
//       bir += element[j];
//     }
//     ikki[ikki.length] = bir;
//   }
//   let sum = "";
//   for (let i = 0; i < strin.length; i++) {
//     for (let j = 0; j < ikki.length; j++) {
//       if (strin[i] === ikki[j])
//         if (sum.length < ikki[j].length) {
//           sum = ikki[j];
//         }
//     }
//   }

//   return sum;
// }

// console.log(ann("babad"));
// // 2-masala 
// function rotateArray(arr, k) {
//   k = k % arr.length;
//   return arr.slice(k).concat(arr.slice(0, k));
// }
// console.log(rotateArray([1, 2, 3, 4, 5], 2)); // [3, 4, 5, 1, 2]
// // 3-masala 
// function twoSum(arr, target) {
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] + arr[j] === target) {
//         return [i, j];
//       }
//     }
//   }
//   return [];
// }
// console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
// //4-masala 
// function hasSum(arr, n) {
//   let sum = arr.reduce((a, b) => a + b, 0);
//   return sum === n;
// }
// console.log(hasSum([2, 4, 1], 7)); // true
// console.log(hasSum([2, 4, 2], 7)); // false
// // 5-masala 
// function arrayDifference(arr1, arr2) {
//   return arr1.filter(x => !arr2.includes(x)).concat(arr2.filter(x => !arr1.includes(x)));
// }
// console.log(arrayDifference([2, 4, 1], [2, 3, 8])); // [4, 1, 3, 8]
// // 6-masala 
// function mostFrequentElement(arr) {
//   const freq = {};
//   for (let num of arr) {
//     freq[num] = (freq[num] || 0) + 1;
//   }
//   let maxNum = null;
//   let maxCount = 0;
//   for (let key in freq) {
//     if (freq[key] > maxCount) {
//       maxCount = freq[key];
//       maxNum = key;
//     }
//   }
//   return Number(maxNum);
// }
// console.log(mostFrequentElement([1, 3, 1, 3, 2, 1])); // 1
// // 7-masala 
// function incrementDigits(str) {
//   return str.replace(/\d/g, d => Number(d) + 1);
// }
// console.log(incrementDigits("abc123")); // "abc234"
// // 8-masala  
// function longestIncreasingSubarray(arr) {
//   let maxLen = 1, currLen = 1;
//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > arr[i - 1]) {
//       currLen++;
//       maxLen = Math.max(maxLen, currLen);
//     } else {
//       currLen = 1;
//     }
//   }
//   return maxLen;
// }
// console.log(longestIncreasingSubarray([10, 20, 30, 10, 40, 50, 52, 55, 6])); // 5
// // 9-masala
// function countOccurrences(arr) {
//   const freq = {};
//   for (let num of arr) {
//     freq[num] = (freq[num] || 0) + 1;
//   }
//   return freq;
// }
// console.log(countOccurrences([1, 2, 2, 3, 4, 4, 4, 5]));
// // {1:1, 2:2, 3:1, 4:3, 5:1}
// //10-masalq 
// function matrixSum(matrix) {
//   let sum = 0;
//   for (let row of matrix) {
//     for (let num of row) {
//       sum += num;
//     }
//   }
//   return sum;
// }
// console.log(matrixSum([[1, 2, 3], [4, 5, 6], [7, 8, 9]])); // 45
 

