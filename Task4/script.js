let box = document.querySelector('#box')
let btnLeft = document.querySelector('.btnLeft')
let btnRight = document.querySelector('.btnRight')


let angle = 0;
btnRight.addEventListener('click', function () {
    angle = angle + 45
    box.style.rotate = angle + 'deg'
})

btnLeft.addEventListener('click', function () {
    angle = angle - 45
    box.style.rotate = `${angle}deg`
})