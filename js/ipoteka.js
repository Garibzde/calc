const amount =document.getElementById("amount");
const years =document.getElementById("years");
const rateButtons=document.querySelectorAll(".rateBtn")

const amountValue = document.getElementById("amountValue")
const yearValue= document.getElementById("yearValue")

const monthlyPayment = document.getElementById("monthlyPayment")
const finalAmount= document.getElementById("finalAmount")
const finalRate= document.getElementById("finalRate")

let selectedRate = 12



rateButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedRate = Number(btn.dataset.rate)

    
    rateButtons.forEach((b) =>
      b.classList.remove("border", "border-blue-600")
    )


    btn.classList.add("border", "border-blue-600");

    calc()
  })
})



amount.addEventListener("input", () => {
  amountValue.innerHTML = amount.value + " ₼"
  calc();
})

years.addEventListener("input", () => {
  yearValue.innerHTML = years.value + " il"
  calc()
})


function calc() {
  const P = Number(amount.value)
  const yearlyRate = selectedRate 
  const r = yearlyRate / 12 / 100
  const n = Number(years.value) * 12

  const monthly =
    (P * r) /
    (1 - Math.pow(1 + r, -n))

  
  monthlyPayment.innerHTML = monthly.toFixed(2) + " ₼"
  finalAmount.innerHTML = P.toLocaleString() + " ₼"
  finalRate.innerHTML = yearlyRate + " %"
}


calc()
