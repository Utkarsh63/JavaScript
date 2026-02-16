const form = document.querySelector('form');
// this usecase case give you empty
//const height = parseInt(document.querySelector('#height').value)

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const height = parseInt(document.querySelector('#height').value);
  const weight = parseInt(document.querySelector('#weight').value);
  const results = document.querySelector('#results');

  if(!height || height <= 0 || isNaN(height)) {
    results.innerHTML = `give a Valid height ${height}`;
  }
  else if(!weight || weight <= 0 || isNaN(weight)){
    results.innerHTML = `give a Valid weight ${weight}`;
  }
  else{
    const bmi = (weight / ((height / 100) ** 2)).toFixed(2);
    
    let category = '' ;

    if(bmi < 18.6){
      category = 'underweight';
    }

    else if(bmi >= 18.6 && bmi<24.9){
      category = 'normal';
    }

    else {
      category = 'overweight';
    }
    
    results.innerHTML = `<span>${bmi} :- ${category}</span>`;


  }
  


});