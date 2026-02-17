// let btn = document.querySelector('button')

// let body = document.querySelector('body')

// body.style.backgroundColor = 'white'
// btn.style.color = 'black'
// body.style.color = 'black'

// btn.addEventListener('click', function () {
//     if (body.style.backgroundColor === 'white') {
//         body.style.backgroundColor = 'black'
//         body.style.color = 'white'
//         btn.style.color = 'white'

//     } else if (body.style.backgroundColor === 'black') {
//         body.style.backgroundColor = 'white'
//         body.style.color = 'black'
//         btn.style.color = 'black'
//     }

// })





let btn = document.querySelector('button');
let body = document.body;

let isDark = false;

btn.addEventListener('click', () => {
  isDark = !isDark;

  body.style.backgroundColor = isDark ? 'black' : 'white';
  body.style.color = isDark ? 'white' : 'black';
  btn.style.color = isDark ? 'white' : 'black';
});