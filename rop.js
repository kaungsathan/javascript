// this function is not pure function
function div2(a,b)
{
    if (b == 0)
    {
        throw new Error("Division by zero");
    }
    return a / b;
}

let left = (value) => ({
    valueOf: () => value,
    isLeft: () => true,
    map: () => left(value)
})

let right = (value) => ({
    valueOf: () => value,
    isLeft: () => false,
    map: (fn) => right(fn(value))
})

function div(a,b)
{
    if (b == 0)
    {
        return left("Division by zero");
    }
    return right(a / b);
}

let result = div(4,0).map(result => result * 2).valueOf();
console.log(result);