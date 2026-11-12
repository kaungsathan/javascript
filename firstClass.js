// first class, function as value
function hello()
{
    console.log('hello');
}
// Rule 1 - function can be assigned to a variable
let fun = hello;
fun();

// Rule 2 - function can be passed as a parameter
function getFun(fn)
{
    console.log('get fun');
    fn();
}
getFun(hello);

// Rule 3 - function can return another function
function getFun2()
{
    console.log('get fun2');
    return function()
    {
        console.log('return function');
    }
}
getFun2()();