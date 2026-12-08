const squares = document.querySelectorAll('.square')
const h1 = document.querySelector('h1')
const reset = document.querySelector('button')

squares.forEach((s) => s.style.backgroundColor = getRandomColor())

squares.forEach((s) => s.addEventListener('click', () => {
    h1.style.backgroundColor = s.style.backgroundColor
}))

reset.addEventListener('click', () => {
    squares.forEach((s) => s.style.backgroundColor = getRandomColor())
    h1.style.backgroundColor = ''
})

function getRandomColor() {
    const r = Math.floor(Math.random() * 256)
    const g = Math.floor(Math.random() * 256)
    const b = Math.floor(Math.random() * 256)
    return `rgb(${r}, ${g}, ${b})`
}