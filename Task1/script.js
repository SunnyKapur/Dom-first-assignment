// ## Task 1: Text Change on Button Click

let h1 = document.querySelector('h1');
let button = document.querySelector('button');

let clicked = false
button.addEventListener('click', function () {
    if (clicked === false) {
        h1.innerHTML = 'welcome'
        clicked =true
    }else{
        h1.innerHTML = 'Hello'
        clicked = false
    }

})



