// Syntax

// switch (key) {    
//     case value:
        
//         break;

//     default:
//         break;
// }

const month = 3
switch (month) {
    case 1:                 // we can also write STRING for match like case Mar:
        console.log("Jan");
        break;

    case 2:
        console.log("Feb");
        break;

    case 3:
        console.log("Mar");         // if we not write break then it execute all the code after conditon match except defaut case                
        break;

    case 4:
        console.log("Apr");
        break;

    default:
        console.log("default case match");        
        break;
}