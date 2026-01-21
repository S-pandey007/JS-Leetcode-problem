// let arr = [11, 25, 1, 22, 64];
let arr = [10, 5, 12, 1, 3];
for (let i = 0; i < arr.length - 1; i++) {
  let min = i;
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[min] > arr[j]) {min = j;}
  }
  if (min !== i) {
    let tem = arr[i];
    arr[i] = arr[min];
    arr[min] = tem;
  }
}

console.log(arr);


// let arr = [11, 25, 1, 22, 64];

// for (let i = 0; i < arr.length - 1; i++) {
//   let min = i; // start with current index
//   for (let j = i + 1; j < arr.length; j++) {
//     if (arr[min] > arr[j]) {
//       min = j; // update min index
//     }
//   }
//   if (min !== i) {
//     let temp = arr[i];
//     arr[i] = arr[min];
//     arr[min] = temp;
//   }
// }

// console.log(arr); // [1, 11, 22, 25, 64]
