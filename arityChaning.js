let arr = ['1','2','3','4','5'];
let nums = arr.map(unary(parseInt));
// let nums = arr.map(n => parseInt(n));

console.log(nums);

function unary(fn)
{
    return function(x)
    {
        return fn(x);
    }
}