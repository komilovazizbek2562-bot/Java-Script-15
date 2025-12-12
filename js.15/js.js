// DOM - Document Object Model /




// const boxID = document.getElementById('box')
// // console.log(boxID);



// const BoxClass = document.getElementsByClassName('box')
// // console.log(BoxClass);

// // Вызов через тэг.
// const buttonTagName = document.getElementsByTagName('button')
// // console.log(buttonTagName);



// Yangi usuli 

// ID boyicha chaqirish
// const BoxID = document.querySelector('#box')
// // console.log('BoxID');

// //  Class boticha chaqirish
// const BoxClass = document.querySelector('.box')
// console.log(BoxClass);
// const boxID = document.querySelector('#box'),
//     buttons = document.querySelectorAll('button'),
//     circule = document.querySelectorAll('.circle')


// boxID.style.borderRadius = '100px'
// boxID.style.backgroundColor = 'black'


// buutons[1].style.borderRadius = '100px'
// buutons[2].style.width = '200px'
// buttons[3].style.backgroundColor = 'blue'

// circule[0].style.borderRadius = '0'

const box = document.querySelector('#box'),
buttons = document.querySelectorAll('button')
const circle = document.querySelectorAll('.circle')
const div = document.createElement('div')
const wrapper = document.querySelector('.wrapper')
// box.style.borderRadius = '100px'
// box.style.backgroundColor = 'purple'

// buttons[1].style.borderRadius = '50px'
// buttons[2].style.width = '200px'
// buttons[3].style.backgroundColor = 'yellow'



// circle[0].style.borderRadius = '0'

// for(let i=0; i<circle.length; i++){
//     circle[i].style.borderRadius = '0'
// }
// for(let i=0; i<circle.length; i++){
//     circle[i].style.borderRadius = '0'
// }

// Hodisalar bilan ishlash
// const div = document.createElement('div')
// div.classList.add('heart')
div.classList.add('heart')
div.style.backgroundColor = 'black'

// wrapper.append(div)//append - divni ohiriga qoshadi.
wrapper.prepend(div)//prepend - divni boshiga qoshadi


circle[0].remove()//remove - elementni ochiradi


buttons[3].remove()