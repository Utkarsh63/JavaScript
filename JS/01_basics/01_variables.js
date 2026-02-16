const accountId = 145533;
let accountEmail = "utkarsh@gmail.com";
var accoundPassword = "425647";
accountCity = "kanpur";

// accountId =2;
accountEmail = "us@gmail.com";
accoundPassword = "111111";
accountCity = "Lucknow";

/*
 Prefer not to use var because of issue in block scope
 and functional scope
*/

console.log(accountId);

console.table([accountId,accountEmail, accoundPassword ,accountCity])
