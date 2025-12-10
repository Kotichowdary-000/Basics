// let x = 10;
// (function () {
//   console.log(x);
//   var x = 20;
// })();

//-----------------------------------Reverse a string
// let str = "Hello world";
// let revstr = "";
// for (let i = str.length - 1; i >= 0; i--) {
//   revstr += str.charAt(i);
// }
// console.log(revstr);

// Fix the following code so it prints numbers 0 to 4) one per second.
// for (let i = 0; i < 5; i++) {
//   setTimeout(() => console.log(i), i*1000);
// } // 1 2 3 4

// for (let i = 0; i < 5; i++) {
//   setTimeout(() => {
//     console.log(i);
//   }, 1000);
// }
// 8. Sorting array with using built in methods
// const arr = [10, 3, 7, 2, 8];

// for (let i = 0; i < arr.length; i++) {
//   for (let j = i + 1; j <= arr.length; j++) {
//     if (arr[i] < arr[j]) {
//       let temp = arr[i];
//       arr[i] = arr[j];
//       arr[j] = temp;
//     }
//   }
//   console.log(arr);
// }
// 9.
// const set = new Set([1, 2, 2, 3, 4, 4, 5]);
// set.add(3);
// console.log([...set]);
// Output is [1,2,3,4,5]  because the sets will not accepts the duplicate values.

// function koti((=>

// )) {

// }

let string = "success";
// let max = 0;

// for (let i = 0; i < string.length; i++) {
//   let count = 0;
//   for (let j = 0; j < string.length; j++) {
//     if (string.charAt(i) == string.charAt(j)) {
//       count++;
//     }
//     max = count;
//   }
// }
// console.log(max);

// 6.

let change = document.querySelectorAll('.color');
// let value = document.querySelectorAll('.color')
// let id = document.getElementById('para1')
function koti() {
  value.forEach(sunny => {
    sunny.style.backgroundColor = "skyblue";
  });
}
koti()
