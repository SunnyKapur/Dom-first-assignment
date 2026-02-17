let h1 = document.querySelector('h1')
let btnIncrement = document.querySelector('.increment')
let btnDecrement = document.querySelector('.decrement')

let add = Number(h1.innerHTML)


btnIncrement.addEventListener('click', function () {
    add = add + 1
    h1.innerHTML = add
})
btnDecrement.addEventListener('click', function () {
    if (add > 0) {
        add = add -1 
    }
    h1.innerHTML = add

})