// Immediately Invoke function Expression (IFFE) : Used for to pollution of global scope 

(function chai() {
    //named iffe
    console.log(`DB connected`);
    
})();   //it is mandatory to use semicolon while writing two iffe

//Arrow function
( (name) => {   //unamed iffe with argument
    console.log(`DB connected to  ${name}`);
} )(`utkarsh`)