function hello(a,b)
{
    if (arguments.length < hello.length) {
        console.warn('Function expected ', hello.length, 'arguments but got ', arguments.length);
    }
    console.log(`${a} ${b}`);
}
console.log('hello.name ', hello.name);
console.log('hello.length ', hello.length); // number of properties
hello();