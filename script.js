const Carticon = document.querySelector('.cart')
const Carttab = document.querySelector('.cart-tab')
const Cartclose = document.querySelector('.close')
const Body = document.querySelector('.wrapper');



const cartitem = document.querySelector('.cards-container')


Carticon.addEventListener('click', () => {
    Carttab.classList.add('cart-tab-active')
    Body.classList.add('wrapper-active');

})

Cartclose.addEventListener('click', () => {
    Carttab.classList.remove('cart-tab-active')
    Body.classList.remove('wrapper-active');



})

const hamburger = document.querySelector('.hamburger')
const navMobile = document.querySelector('.mobile-navlist')

hamburger.addEventListener('click', () => {
    navMobile.classList.toggle('mobile-navlist-active')
    


})

