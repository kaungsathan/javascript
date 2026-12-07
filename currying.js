function pipe(...fns)
{
    return function(x)
    {
        return fns.reduce((input,fn) => fn(input), x);
    }
}

function inc(x)
{
    return x + 1;
}

function add(x)
{
    return function(y)
    {
        return x + y;
    }
}

console.log('add ', add(3)(4));
let test = add(1);
console.log('test ', test(3));

let newFun = pipe(add(1),inc); // x=>1, y=>3
console.log(newFun(3));


function add2(x,y)
{
    return x + y;
}

function curry(fn)
{
    return function(x)
    {
        // return fn.length == 1 ? fn(x) : fn.bind(fn,x);

        return function(y)
        {
            return fn(x,y);
        }
    }
}

newFun = curry(add2);
console.log('curry ', newFun(2)(2));

function curry2(fn)
{
    return function(...args)
    {
        return args.reduce((x,y) => fn(x,y));
    }
}

newFun = curry2(add2);
console.log('curry2 ', newFun(2,2,4));