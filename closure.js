// state management using function
// inner function can use outer function variables
function outer()
{
    let a = 10;
    console.log('outer');
    inner();
    function inner()
    {
        console.log('inner ', a);
    }
}
outer();

function unique()
{
    let id = 0;
    return function()
    {
        console.log('unique id ', id);
        return id++;
    }
}
let uniqueId = unique();
console.log(uniqueId());
console.log(uniqueId());
console.log(uniqueId());