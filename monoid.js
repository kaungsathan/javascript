let plus = {
    identity: () => 0,
    binaryOp: (a,b) => a+b
}

let mult = {
    identity: () => 1,
    binaryOp: (a,b) => a*b
}

let min = {
    identity: () => Infinity,
    binaryOp: (a,b) => Math.min(a,b)
}

function fold(monoid, arr)
{
    return arr.reduce(monoid.binaryOp, monoid.identity());
}

let nums = [1,2,3,4,5];
console.log(fold(plus, nums));
console.log(fold(mult, nums));
console.log(fold(min, nums));