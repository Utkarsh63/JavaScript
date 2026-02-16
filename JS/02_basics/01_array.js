// const myArr = [2,5,3,8,9];

const myArr2 = new Array(1,5,8,9,2)
//console.log(myArr2[0]);

//   Array Methods 

// myArr.push(6);
// myArr.push(7);
// myArr.pop();  remove the value from the last index 


//myArr.unshift(9);   // add the value in 0 index ; but it is not good for large data as 
                     //lots of memory required to shift the elemnt

//myArr.shift();  // remove the element from the  0 index


// console.log(myArr.includes(7));
// console.log(myArr.indexOf(2));


// const newArr = myArr.join();  // bind and converted into string 
// console.log(newArr);
// console.log(typeof newArr);


    // Slice & Splice

const myArr = [2,5,3,8,9]

console.log("A",myArr);

const myn1 = myArr.slice(1,3);
console.log(myn1);
console.log("B",myArr);

const myn2 = myArr.splice(1,3); //in splice original array manipulate while in slice array is same 
console.log(myn2);
console.log("C",myArr);


