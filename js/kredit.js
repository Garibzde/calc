const amount = document.getElementById('amount')
const months =document.getElementById('months')
const rate =document.getElementById('rate')
const amountValue =document.getElementById('amountValue')
const monthsValue = document.getElementById('monthsValue')
const rateValue =document.getElementById('rateValue')
const monthsPay =document.getElementById('monthsPay')

amount.addEventListener('input',calc)
months.addEventListener('input',calc)
rate.addEventListener('input',calc)

calc()

function calc() {
    let mebleg = Number(amount.value) 
    let ay = Number(months.value)
    let faiz= Number(rate.value)/100/12

    amountValue.innerHTML=mebleg+' ₼'
    monthsValue.innerHTML=ay+ ' ay'
    rateValue.innerHTML=rate.value + ' %'

    let ayliq=(mebleg*faiz)/ (1 - Math.pow(1 + faiz, -ay))
    monthsPay.innerHTML = ayliq.toFixed(2) + ' ₼'; 

}