//***************   reduce() method ****************

const myNums = [1,2,3]

const totalNums = myNums.reduce(function (acc, currval) {
    console.log(`acc: ${acc} and curr value: ${currval}`);
    return(acc + currval)
    
},0)
console.log(totalNums);



// const totalNums = myNums.reduce((acc, currval) => acc + currval ,0 );   // by using call back function
// console.log(totalNums);



const shoppingCart = [
    {
        item : "JS Course",
        price : 1200
    },

    {
        item : "Python Course",
        price : 800
    },

    {
        item : "DSA Course",
        price : 2000
    },

    {
        item : "Mern Course",
        price : 2500
    }

]

const pricetoPay = shoppingCart.reduce((acc,item) => {console.log(`acc: ${acc} item: ${item.price}`);
return acc+item.price},0);



console.log(pricetoPay);
