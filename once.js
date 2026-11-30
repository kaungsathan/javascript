// imperative solution
let paymentDone = false;
function payment()
{
    if(!paymentDone)
    {
        console.log('payment');
        paymentDone = true;
    }
}

function order()
{
    console.log('order');
}

payment();
payment();

order();
order();

// functional soulution
console.log('');
console.log('once function call');
function book()
{
    console.log('book');
}

function once(fn) //HOF - higer order function -> accept function or return function
{
    let done = false;
    return function()
    {
        if (!done)
        {
            done = true;
            fn();
        }
    }
}

book = once(book);
book();
book();

order = once(order);
order();
order();
order();