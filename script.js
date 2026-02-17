// let h1 = document.querySelector('h1')
// let btn = document.querySelector('button')

// btn.addEventListener('click', function () {
//    if( h1.innerHTML == 'Hello'){
//      h1.innerHTML = 'welcome'
//    }else{
//      h1.innerHTML = 'Hello'
//    }
// })




// let box = document.querySelector('.square')
// let btn = document.querySelector('button')

// btn.addEventListener('click', function () {
//     if (box.style.backgroundColor == 'red') {
//         box.style.backgroundColor = 'green'
//     } else if (box.style.backgroundColor == 'green') {
//         box.style.backgroundColor = 'blue'
//     } else {
//         box.style.backgroundColor = 'red'
//     }
// })



// let box = document.querySelector('.square')
// let btn = document.querySelector('button')


// btn.addEventListener('click',function(){
//    if( box.style.visibility == 'visible'){
//      box.style.visibility = 'hidden'
//    }else{
//      box.style.visibility = 'visible'
//    }
// })




// let box = document.querySelector('.square')
// let leftBtn = document.querySelector('.left')
// let rightBtn = document.querySelector('.right')


// let angel = 0

// leftBtn.addEventListener('click', function () {
//     angel = angel - 45
//     box.style.rotate = angel + 'deg'
// })
// rightBtn.addEventListener('click', function () {
//     angel = angel + 45
//     box.style.rotate = angel + 'deg'
// })




// let h1 = document.querySelector('h1')
// let leftBtn = document.querySelector('.left')
// let rightBtn = document.querySelector('.right')

// let count = 0
// leftBtn.addEventListener('click', function () {
//     count = count + 1
//     h1.innerHTML = count
// })
// rightBtn.addEventListener('click', function () {
//     if (count > 0) {
//         count = count - 1
//         h1.innerHTML = count
//     }
// })


// let btn = document.querySelector('.change')
// let h1 = document.querySelector('h1')
// let body = document.body

// let click = false
// btn.addEventListener('click', function () {
//     if (click === false) {
//         body.style.backgroundColor = 'black'
//         h1.style.color = 'white'
//         btn.style.color = 'white'
//         click = true
//     } else {
//         body.style.backgroundColor = 'white'
//         h1.style.color = 'black'
//         btn.style.color = 'black'
//         click = false
//     }
// })



// let input = document.querySelector('input')
// let p = document.querySelector('p')

// input.addEventListener('input',function(){
//     p.innerHTML = input.value
// })


// let box = document.querySelector('.square')

// box.addEventListener('mouseover',function(){
//     box.style.backgroundColor = 'blue'
// })
// box.addEventListener('mouseleave',function(){
//     box.style.backgroundColor = ''
// })


// let p = document.querySelector('p')
// let btn = document.querySelector('button')

// let clicking = false
// btn.addEventListener('click', function () {
//     if (clicking === false) {
//         p.innerHTML = 'Button Clicked'
//         clicking = true
//         console.log(btn + "hello")
//     }
// })



let stopBtn = document.querySelector('.stop')
let readyBtn = document.querySelector('.ready')
let goBtn = document.querySelector('.go')

let red = document.querySelector('.red')
let yellow = document.querySelector('.yellow')
let green = document.querySelector('.green')


stopBtn.addEventListener('click', function () {
    red.style.backgroundColor = 'red'
     yellow.style.backgroundColor = ''
     green.style.backgroundColor = ''
})
readyBtn.addEventListener('click', function () {
    yellow.style.backgroundColor = 'yellow'
    red.style.backgroundColor = ''
    green.style.backgroundColor = ''
})
goBtn.addEventListener('click', function () {
    green.style.backgroundColor = 'green'
     red.style.backgroundColor = ''
      yellow.style.backgroundColor = ''

})