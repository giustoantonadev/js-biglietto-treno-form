console.log('it works');

const distanceEl = document.getElementById('kilometers')
//console.log(distanceEl);
const ageEl = document.getElementById('age')
//console.log(ageEl);
const buttonEl = document.querySelector('button')
//console.log(buttonEl);

buttonEl.addEventListener('click', function (e) {
    const distance = Number(distanceEl.value)
    const age = Number(ageEl.value)
    console.log(distanceEl, ageEl);

    const price = distance * 0.21;
    let totalCost;

    if (age < 18) {
        totalCost = price * 0.8;
    } else if (age >= 65) {
        totalCost = price * 0.6;
    } else {
        totalCost = price;
    }
    console.log('Full price:', price.toFixed(2));
    console.log('Final price:', totalCost.toFixed(2));
})






