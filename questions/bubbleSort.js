let arr = [ 1, 4, 2, 5, -2, 3 ]

for(let i=0;i<=arr.length;i++){
    for(let j=0;j<arr.length-1-i;j++){
        if(arr[j]>arr[j+1]){
            let temp = arr[j]
            arr[j]=arr[j+1]
            arr[j+1]=temp
        }
    }
}

console.log(arr)

/*
Metric,Complexity,Explanation
Time Complexity,O(n2),You have nested loops where the inner work is proportional to the size of the array.
Space Complexity,O(1),"You are sorting the array ""in-place,"" meaning you aren't creating a new large data structure."

*/