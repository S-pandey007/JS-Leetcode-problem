// get string count
let str = "hello"
let ans=[]
for(let i=0;i<str.length;i++){
    let count =highestCount(str[i],str)
    
    if(!ans.some(item=>item.value===str[i]))
    {
    ans.push({count:count,value:str[i]})
    }
}

console.log(ans)

function highestCount(s,str){
    let count=0
    for(let i=0;i<str.length;i++){
        if(str[i]===s) count++
    }
    return count
}

