//  array two pointer reverse

let arr = [1, 2, 3, 4, 5, 6, 7];
let i = 0;
let j = 4;
let tem;
reverse(i, j);
console.log(arr);
function reverse(i, j) {
  while (i < j) {
    tem = arr[i];
    arr[i] = arr[j];
    arr[j] = tem;
    i++;
    j--;
  }
}
