const hamburger = document.querySelector('.hamburger')
const nav = document.querySelector('nav')
const navLinks = document.querySelectorAll('nav a')
const body = document.querySelector('body')

const fullNavToggle = () => {
    nav.classList.toggle('active')
    hamburger.classList.toggle('is-active')
    body.classList.toggle('no-scroll')
}

hamburger.addEventListener('click', fullNavToggle)

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (nav.classList.contains('active')) fullNavToggle
    })
})



const tariffs = document.querySelectorAll('.price-item')
const basic = document.querySelector('#basic-tariff')
const standard = document.querySelector('#standard-tariff')
const premium = document.querySelector('#premium-tariff')
const tariffArray = [basic, standard, premium]
const tariffButtons = document.querySelectorAll('.select-tariff')

const clearTariffs = () => {
    tariffs.forEach((el) => {
        el.classList.remove('selected')
    })
}
const selectTariff = (tariff) => {
    clearTariffs()
    tariff.classList.add('selected')
}

const handleTariffClick = (event) => {
    tariffArray.forEach((el) => {
        if (el.contains(event.target)) {
            selectTariff (el)
            return
        }
    })
}

tariffButtons.forEach((btn) => {
    btn.addEventListener('click', (event) => handleTariffClick(event))
})