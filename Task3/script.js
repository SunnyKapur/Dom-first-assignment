// ## Task 3: Show and Hide a Box
// **Create:**
// - One button  
// - One box with text inside it  

// **When button is clicked:**
// - If box is visible → hide the box  
// - If box is hidden → show the box again  

// The box should not be deleted, only hidden.

// ---


let box = document.querySelector('#box');
let btn = document.querySelector('button');

btn.addEventListener('click', function () {
    if (box.style.visibility === 'hidden') {
        box.style.visibility = 'visible'
    }else{
         box.style.visibility = 'hidden'
    }
})
// let box = document.querySelector('#box');
// let btn = document.querySelector('button');

// btn.addEventListener('click', function () {
//     if (box.style.display === 'block') {
//         box.style.display = 'none'
//     }else{
//          box.style.display = 'block'
//     }
// })