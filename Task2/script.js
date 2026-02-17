// ## Task 2: Change Box Color on Click
// **Create:**
// - One square box  
// - One button  

// **When button is clicked:**
// - First click → box becomes red  
// - Second click → box becomes green  
// - Third click → box becomes blue  
// - Fourth click → box becomes red again  

// This cycle should continue.

// ---



let box = document.querySelector('#box')
let btn = document.querySelector('button')

let count = 1

btn.addEventListener('click', function () {
    if (box.style.backgroundColor == "red") {
        box.style.backgroundColor = 'green'
    } else if (box.style.backgroundColor == 'green') {
        box.style.backgroundColor = 'blue'
    } else {
        box.style.backgroundColor = 'red'
    }
})