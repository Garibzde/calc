
const amount= document.getElementById('amount')
const amountNow= document.getElementById('amountNow')
const total= document.getElementById('total')
const monthlyProfit=document.getElementById("monthlyProfit")
const rateValue =document.getElementById("rateValue")
const buttons =document.querySelectorAll('.month-btn')

let selectedMonth =3
let mode="monthly"

const faizMonthly = {
    3: 8,
    6: 8.5,
    12: 8.5,
    18: 9,
    24: 7.5,
    36: 7.5
}


const faizYearly = {
    3: 8,
    6: 9,
    12: 9.5,
    18: 10,
    24: 8.5,
    36: 8.5
}


document.getElementById("btn-monthly").addEventListener("click", () => {
    mode = "monthly"
    document.getElementById("btn-monthly").classList.add("bg-white", "shadow-sm")
    document.getElementById("btn-yearly").classList.remove("bg-white", "shadow-sm")
    calc()
});

document.getElementById("btn-yearly").addEventListener("click", () => {
    mode = "yearly"
    document.getElementById("btn-yearly").classList.add("bg-white", "shadow-sm")
    document.getElementById("btn-monthly").classList.remove("bg-white", "shadow-sm")
    calc()
})


buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'))
        btn.classList.add('active')
        selectedMonth =Number(btn.dataset.month)
        calc()
    })
})


amount.addEventListener('input', () => {
    amountNow.innerHTML =amount.value +" ₼"
    calc()
})


function calc() {
    let mebleg =Number(amount.value)

   
    let faizDerecesi = 
        mode ==="monthly" 
        ? faizMonthly[selectedMonth] 
        : faizYearly[selectedMonth]

   
    let qazanc = (mebleg*faizDerecesi* selectedMonth) / (12 * 100)

   
    let ayliq =qazanc/selectedMonth

    total.innerHTML =qazanc.toFixed(2) + " ₼"
    monthlyProfit.innerHTML =ayliq.toFixed(2) + " ₼"
    rateValue.innerHTML =faizDerecesi + " %"
}


calc()
