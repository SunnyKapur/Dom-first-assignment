let box = document.querySelector('.box')

box.addEventListener('mouseover', function () {
  box.style.backgroundColor = "pink"
})

box.addEventListener('mouseleave', function () {
  box.style.backgroundColor = ''
})