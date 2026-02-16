const myNums = [1,3,4,5,6,7,8,9,2]

const newNum = myNums.map( (num) => { return num + 2})
console.log(newNum);


//const newNum = [1,2,3,4,5,6,7,8,9,10]

const myNum = newNum
              .map((num) => num*10)
              .map((num) => num+10)
              .filter((num => num>30))  

//console.log(myNum);


const myBooks = [
    {
        title: 'book1', genre: 'fiction', publish: 1996
    },

    {
        title: 'book2', genre: 'comedy', publish: 2002
    },

    {
        title: 'book3', genre: 'action', publish: 2008
    }
]

//const userBooks = myBooks.filter( (bk) => bk.genre === 'action');

const userBooks = myBooks.filter( (bk) => { return bk.publish > 2000 && bk.genre == 'action'});
//console.log(userBooks);
