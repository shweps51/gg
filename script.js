const kek1 = document.getElementById("kek1")
const kek2 = document.getElementById("kek2")
const kek3 = document.getElementById("kek3")
const proverka = document.getElementById("proverka")
const rez = document.getElementById("rez")

function pusto() {
    let a = kek1.value
    let b = kek2.value
    let c = kek3.value
    if (isNaN (a)) || (isNaN (b)) || (isNaN (c)) 
        rez.textContent = "Ошибка ввода данных"
}