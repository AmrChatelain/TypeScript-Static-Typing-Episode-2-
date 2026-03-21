/**
 *  *info:TypeScript expands the existing JavaScript syntax, adding new features and capabilities.
 * *info:In fact, you can write plain JavaScript code in TypeScript files, and it will still work

**info: Static Typing:
In JavaScript, a variable can hold different types of values like numbers or strings at any given time.
This flexibility can be useful, but it can also lead to hidden mistakes. These mistakes only show up at runtime
(ie. when the program is executed), making them trickier to find.
TypeScript allows you to define the type of variables during development 
(i.e. when writing code). This helps catch errors early in the development process,
making your code more reliable 

*/

function TotalPrice(price: number, taxes: number){
 console.log(price +taxes);

}

TotalPrice(5,10); // runs normal

TotalPrice('5','10'); // gives an error (type 'string' is not assignable to parameter of number.)

// ** NOTE: that giving the value any will make TS very flexible

interface person {
    first: string, // makes it required
    last: string,  // makes it required
    [key: string]: any // let us add any additional properties we want to add later
}

const person ={
    first: 'mark',
    last: 'jeff',
    happy:true
}