let arr = [1, 2, 3, 4, 5];
let tem = arr[0];
for (let i = 0; i < arr.length - 1; i++) {
  arr[i] = arr[i + 1];
}
arr[arr.length - 1] = tem;

console.log(arr);

/*
// less time complexity high space complexity

let arr = [1,2,3,4,5]
let tem=new Array(arr.length)
let k=2
k=k% arr.length;

for(let i=0;i<arr.length;i++){
    tem[i]=arr[(i+k)%arr.length]
}

console.log(tem)
*/
