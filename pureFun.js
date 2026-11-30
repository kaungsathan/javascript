// no side effect function
function add(a,b)
{
    return a + b;
}

let result = add(1,2); // same input 1 & 2, same output 3

let data = 10;
// Impure function
function getData() // data is global var and can be changed so getData not always return same output
{
    return data;
}
console.log('getData ', getData());

function getDate() // impure function
{
    return new Date();
}
console.log('getDate ', getDate());