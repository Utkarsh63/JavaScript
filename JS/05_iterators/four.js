const myObj = {
    js : 'javascript',
    cpp : 'C++',
    rb : 'ruby',
    swift : 'swift by apple'
}

for (const key in myObj) {               //  by using forin loop
    //console.log(myObj[key]);
    
}

for (const key in myObj) {
   // console.log(`${key} shortcut is for ${myObj[key]}`);
    
}


//For Array Using forin loop

const programming = ["js", "rb", "py", "java", "cpp"]

for (const key in programming) {
   // console.log(programming[key]);
    
}

// **********************.  MAP return a new array.     **********


const map = new Map()     
map.set('In', "India")
map.set('US',"United state of america")
map.set('Fr', "France")
map.set('In', "India")

for (const key in map) {  //map can not by iterate by forin loop
   // console.log(key);    
    
    
}

