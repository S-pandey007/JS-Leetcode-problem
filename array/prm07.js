
// condition 1
// let prices =[7,1,5,3,6,4]
// condition 2
// let prices =[1,2,3,4,5]
// condition 3
let prices =[7,6,4,3,1]

let profit=0;
let min=prices[0]

for(let i=0;i<prices.length;i++){
    if(prices[i]<min){
        min=prices[i]
    }
    profit+=prices[i]-min
    min=prices[i]
}

console.log(profit)