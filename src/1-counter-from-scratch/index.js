const counter = document.querySelector('#counter');
const increment = document.querySelector('#increment-btn');
const reset = document.querySelector('#reset-btn');

let count = 0;

document.body.addEventListener('click', (event) => {
    // console.log(event.target);
    
    if (event.target === increment) {
        count++;
        counter.textContent = `${count}`;
    }

    else if (event.target === reset) {
        count = 0;
        counter.textContent = `${count}`;
    }
})