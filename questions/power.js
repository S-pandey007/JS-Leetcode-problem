function Power(x,n){
    if(n==0) return 1.0;
    let ans = recursion(x,n);
    return n<0?1/ans:ans;
}

function recursion(x,n){
    if(n==0) return 1;
    let ans = recursion(x,parseInt(n/2));
    if(n%2==0) return ans*ans;
    return ans*ans*x
}

console.log(Power(2,10))