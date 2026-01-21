// let height = [4,2,0,3,2,5]
let height =[0,1,0,2,1,0,1,3,2,1,2,1]

let left=new Array(height.length)
let right=new Array(height.length)
let maxLeft=height[0]
let maxRight=height[height.length-1]
left[0]=maxLeft
right[right.length-1]=maxRight
let ans=0

for(let i=1;i<height.length;i++){
    
        maxLeft=Math.max(height[i],maxLeft)
        left[i]=maxLeft
    
}

console.log("left max : ",left)

for(let i=height.length-2;i>=0;i-- ){
    
        maxRight=Math.max(height[i],maxRight)
        right[i]=maxRight
}

console.log("max rigth : ",right)

for(let i=0;i<height.length;i++){
    ans+=Math.min(left[i],right[i])-height[i]
}

console.log("answer :",ans)