const marvelHeroes = ['thor' , 'ironman' , 'spiderman'];
const dcHeroes = ['batman' , 'superman' , 'flash' ];

//marvelHeroes.push(dcHeroes);  //add array as a another element 

//console.log(marvelHeroes);
//console.log(marvelHeroes[3][1]);

// const allHeroes = marvelHeroes.concat(dcHeroes); // add element of dcHeroes in the array(marvelheroes) 
// console.log(allHeroes);

// const allnewHeroes = [...marvelHeroes, ...dcHeroes] //Spread operator 
// console.log(allnewHeroes);


// const anotherArr = [1,5,3,[6,9,3],4,0,34,[67,46,33,],69,70];
// const realanotherArr = anotherArr.flat(Infinity);
// console.log(realanotherArr);


console.log(Array.isArray("Utkarsh"));
console.log(Array.from("Utkarsh"));   // we can take object too 

// console.log(Array.from({name: "utkarsh"})); //Intersting case it does not convert
//  //into array a it need to describe what you want to convert into array key or value

let score1 = 100;
let score2 = 200;
let score3 = 300;
console.log(Array.of(score1,score2,score3));
