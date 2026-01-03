// marge two sorted array
/*
let arr1=[2,4,6];
let arr2=[1,3,5,7,8]

let rs=[...arr1,...arr2]

console.log(rs.sort())
*/

/*
let arr1=[2,4,6];
let arr2=[1,3,5,7,8]
let i=j=k=0
let marge = new Array(arr1.length+arr2.length)
while(i<arr1.length && j<arr2.length){
    if(arr1[i]<arr2[j]){
        marge[k]=arr1[i]
        i++
        k++
    }else{
        marge[k]=arr2[j]
        j++
        k++
    }
}

while(j<arr2.length){
    marge[k++]=arr2[j++]
}

while(i<arr1.length){
    marge[k++]=arr1[i++]
}

console.log(marge)*/

 /*================================== */
 var merge = function(nums1, m, nums2, n) {
    let i = 0, j = 0, k = 0;
    let temp = new Array(m + n); // temporary array

    while (i < m && j < n) {
        if (nums1[i] < nums2[j]) {
            temp[k++] = nums1[i++];
        } else {
            temp[k++] = nums2[j++];
        }
    }

    // Fill remaining elements from nums1
    while (i < m) {
        temp[k++] = nums1[i++];
    }

    // Fill remaining elements from nums2
    while (j < n) {
        temp[k++] = nums2[j++];
    }

    // Copy merged result back into nums1
    for (let x = 0; x < m + n; x++) {
        nums1[x] = temp[x];
    }
};
