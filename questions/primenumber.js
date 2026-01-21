/*
                                sieve of Eratosthenes
    The Sieve of Eratosthenes is an efficient algorithm for finding all prime numbers up to a specified integer n.
    It works by iteratively marking the multiples of each prime number starting from 2.
    The numbers that remain unmarked after all multiples have been marked are the prime numbers.

    Here's how the algorithm works:

    step 1: create an array of boolean values, n+1 in size, initialized to true.
    step 2: strart with then first prime number which is 2.
           condition: i<=Math.floor(Math.sqrt(n))  // square root of n
    step 3: if then value is true, then make all multiples of that number false.
           Example: starting from 2, then mark 4,6,8,10.... as false. // means these are not prime numbers.
    step 4: repeat step 3 for the next number in the array that is still true.

    step 5: finally, then indices of the array that are still true are the prime numbers up to n.

    TIME COMPLEXITY: O(n log( log n))
    SPACE COMPLEXITY: O(n)
*/
function primeNumber(n){
    let arr =new Array(n+1).fill(true)
    
    for(let i=2;i<=Math.floor(Math.sqrt(n));i++){
        if(arr[i]==true){
            for(let j=i*i;j<=n;j+=i){
                arr[j]=false
            }
        }
    }
    
    for(let i=2;i<=n;i++){
       if(arr[i]){ console.log(i)}
    }
}

primeNumber(30)