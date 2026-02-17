let stopbtn = document.querySelector('.stop')
let readybtn = document.querySelector('.ready')
let gobtn = document.querySelector('.go')


let red = document.querySelector('.red')
let yellow = document.querySelector('.yellow')
let green = document.querySelector('.green')


stopbtn.addEventListener('click',function(){
    red.style.backgroundColor = 'red'
    yellow.style.backgroundColor = ''
     green.style.backgroundColor = ''
})
readybtn.addEventListener('click',function(){
    yellow.style.backgroundColor = 'yellow'
     red.style.backgroundColor = ''
     green.style.backgroundColor = ''
})
gobtn.addEventListener('click',function(){
    green.style.backgroundColor = 'green'
     red.style.backgroundColor = ''
      yellow.style.backgroundColor = ''
})

