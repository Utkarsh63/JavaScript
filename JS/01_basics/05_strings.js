const name ="utkarsh"
const repoCount = 50

//M-1: concatenation : but this is not the correct way to write it 
console.log(name + repoCount +"value");  

 
//M-2: console.log(`my name is ${name} and my repo count is ${repoCount}`); 


//Another way to display strings 
const gameName = new String ("Utkarsh-sky");


// console.log(gameName[0]);
// console.log(gameName.__proto__);

// console.log(gameName.length);
// console.log(gameName.toUpperCase());
// console.log(gameName.charAt(4));
// console.log(gameName.indexOf('s'));


// const newString = gameName.substring(0,4); // we can not use negative value in substrings
// console.log(newString);

// const anotherString = gameName.slice(-10,4);
// console.log(anotherString);
 
// const newStringone = "     utkarsh      ";
// console.log(newStringone);
// console.log(newStringone.trim());

 const url = 'https://utkarsh.com/utkarsh%20singh'
// console.log(url.replace('%20' , '_'));

console.log(url.includes("utkarsh")); // tell whether utkarsh is included or not in url  

console.log(gameName.split("-"));

