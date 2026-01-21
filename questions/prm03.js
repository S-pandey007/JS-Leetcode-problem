let arr = [1, 2, 3, 4, 5];

let k = 2;
for (let j = 1; j <= k; j++) {
  let tem = arr[0];
  for (let i = 0; i < arr.length - 1; i++) {
    arr[i] = arr[i + 1];
  }
  arr[arr.length - 1] = tem;
}

console.log(arr);
