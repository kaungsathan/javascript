function appendHi(str)
{
    return str + ' hi';
}

function toUpper(str)
{
    return str.toUpperCase();
}

console.log('appendHi ', appendHi('hello'));
console.log('toUpper ', toUpper('hello'));

function appendHiAndToUpper(str)
{
    return toUpper(appendHi(str));
}

console.log('result ', appendHiAndToUpper('hello'));

function compose2(fnA,fnB)
{
    return function(x)
    {
        return fnA(fnB(x));
    }
}

let newFun = compose2(toUpper, appendHi);
console.log(newFun('hello'));

function compose(...fns)
{
    return function(x)
    {
        return fns.reduceRight((input,fn) => fn(input), x);
    }
}

function incOne(x)
{
    return x + 1;
}

function double(x)
{
    return x * 2;
}

function divBy3(x)
{
    return x / 3;
}

newFun = compose(divBy3,double,incOne);
console.log('compose ', newFun(5));

function pipe(...fns)
{
    return function(x)
    {
        return fns.reduce((input,fn) => fn(input), x);
    }
}

newFun = pipe(incOne,double,divBy3);
console.log('pipe ', newFun(5));
// go to currying for multi params