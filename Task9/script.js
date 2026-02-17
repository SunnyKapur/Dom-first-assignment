let p = document.querySelector('p')
let btn = document.querySelector('button')

let clicking = false

btn.addEventListener('click', function () {
  if (clicking === false) {
    p.innerHTML = 'Button Clicked'
    clicking = true
  }
})
// let p = document.querySelector('p')
// let btn = document.querySelector('button')


// btn.addEventListener('click', function () {

//     p.innerHTML = 'Button Clicked'
//     btn.disable = true
// })


