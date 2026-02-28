// Task 1

// var btn = document.querySelector('button')
// var p = document.querySelector('p')

// btn.addEventListener('click', function () {
//     p.innerHTML == 'Hello' ? p.innerHTML = 'Welcome' : p.innerHTML = 'Hello'
// })

// *****************************************************************************************

// Task2

// var btn = document.querySelector('button')
// var box = document.getElementById('box')

// var color = {
//     1: 'red',
//     2: 'green',
//     3: 'blue'
// }

// var count = 1

// btn.addEventListener('click', function () {
//     box.style.backgroundColor = color[count]
//     count++

//     if (count > 3) count = 1


// if (count == 0) {
//     box.style.backgroundColor = 'red'
//     count++
// }
// else if (count == 1) {
//     box.style.backgroundColor = 'green'
//     count++
// }
// else if (count == 2) {
//     box.style.backgroundColor = 'blue'
//     count++
// } else {
//     box.style.backgroundColor = 'red'
//     count = 0
// }
// })

// *****************************************************************************************

// Task3

// var btn = document.querySelector('button')
// var box = document.getElementById('box')
// var heading = document.querySelector('h5')

// box.style.display = 'block'

// btn.addEventListener('click', function () {
//     box.style.display == 'block' ? box.style.display = 'none' : box.style.display = 'block'
// })

// *****************************************************************************************

//Task4

// var left = document.querySelector('#left')
// var right = document.querySelector('#right')
// var box = document.getElementById('box')

// var rotated = 0

// left.addEventListener('click', function () {
//     rotated += -45
//     box.style.rotate = `${rotated}deg`
// })

// right.addEventListener('click', function () {
//     rotated += 45
//     box.style.rotate = `${rotated}deg`
// })

// *****************************************************************************************

//Task5

// var add = document.querySelector('#add')
// var sub = document.querySelector('#sub')
// var h1 = document.querySelector('h1')

// var count = 0

// add.addEventListener('click', function () {
//     count++
//     h1.innerHTML = count
// })

// sub.addEventListener('click', function () {
//     if (count > 0) count--
//     h1.innerHTML = count
// })

// *****************************************************************************************

//Task6

// var main = document.querySelector('#main')
// var h1 = document.querySelector('h1')
// var mode = document.getElementById('mode')

// var flag = true

// mode.addEventListener('click', function () {
//     if (flag) {
//         main.style.backgroundColor = '#fff'
//         h1.style.color = '#222'
//         mode.style.color = '#222'
//         mode.style.fontWeight = 700
//         flag = false
//     } else {
//         main.style.backgroundColor = '#222'
//         h1.style.color = '#fff'
//         mode.style.color = '#fff'
//         flag = true
//     }
// })

// *****************************************************************************************

//Task7

// var input = document.querySelector('input')
// var p = document.querySelector('p')

// input.addEventListener('input', function () {
//     p.innerHTML = input.value
// })

// *****************************************************************************************

//Task8

// var box = document.querySelector('#box')

// box.addEventListener('mouseenter', function () {
//     box.style.backgroundColor = 'cornflowerblue'
// })

// box.addEventListener('mouseleave', function () {
//     box.style.backgroundColor = 'orangered'
// })

// *****************************************************************************************

//Task9

// var btn = document.querySelector('#btn')
// var main = document.querySelector('#main')
// var paragraph = document.createElement('p')

// btn.addEventListener('click', function () {
//     main.appendChild(paragraph)
//     paragraph.innerHTML = 'Button Clicked'
//     console.log(paragraph);
//     alert('button is still working!')
// })

// *****************************************************************************************
