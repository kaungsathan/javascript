function factorial(n) 
{
    console.log('Calculating factorial of ' + n);
    let result = 1;
    for(let i = 1; i <= n; i++)
    {
        result *= i;
    }
    return result;
}

console.log(factorial(3));

function memonize(fn)
{
    let cache = {};
    return function(n)
    {
        if(!cache[n])
        {
            cache[n] = fn(n);
        }
        return cache[n];
    }
}

factorial = memonize(factorial);
console.log(factorial(4));
console.log(factorial(4));
console.log(factorial(6));

function double(x)
{
    console.log('Calculating double of ' + x);
    return x * 2;
}

double = memonize(double);
console.log(double(5));
console.log(double(5));
console.log(double(3));
console.log(double(3));