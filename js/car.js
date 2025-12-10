const price= document.getElementById('price')
const down=document.getElementById('down')
const months=document.getElementById('months')

const priceValue=document.getElementById('priceValue')
const downValue=document.getElementById('downValue')
const monthValue =document.getElementById('monthValue')

const monthlyPay = document.getElementById('monthlyPay')
const creditAmount =document.getElementById('creditAmount')
const yearlyRate = document.getElementById('yearlyRate')
const commission =document.getElementById('commission') 
const totalPay =document.getElementById('totalPay')

const typeButtons=document.querySelectorAll('.calc-type')

const yearlyRates ={
    electric:14,
    hybrid:14.5,
    other:15
}

const downMin={
    electric:10,
    hybrid:20,
    other:40
}
let carType ='electric'

function changeCarType(type) {
    carType=type

    typeButtons.forEach(btn=>{
        btn.classList.remove("bg-white", "shadow", "text-black")
        btn.classList.add('text-gray-600')
    })

    const activeBtn=Array.from(typeButtons)
                        .find(btn=>btn.dataset.type===type)

   if (activeBtn) {
    activeBtn.classList.add("bg-white", "shadow", "text-black")
    activeBtn.classList.remove("text-gray-600")
   }             
   const newMin = downMin[type]
   down.min=newMin
   
   if (Number(down.value) <newMin) {
    down.value=newMin
   }

   calc();
}

typeButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.type;
    changeCarType(type);
  });
});

price.addEventListener("input", calc);
down.addEventListener("input", calc);
months.addEventListener("input", calc);

function calc() {
  const carPrice = Number(price.value);
  const downPercent = Number(down.value);
  const month = Number(months.value);

  priceValue.innerHTML = carPrice.toLocaleString() + " ₼";
  downValue.innerHTML = downPercent + " %";
  monthValue.innerHTML = month + " ay";

  const downAmount = carPrice * (downPercent / 100);
  const kredit = carPrice - downAmount;
  creditAmount.innerHTML = kredit.toFixed(2) + " ₼";

  const yearly = yearlyRates[carType];
  yearlyRate.innerHTML = yearly + " %";

  let kom = kredit * 0.005;
  if (kom < 20) kom = 20;
  commission.innerHTML = kom.toFixed(2) + " ₼";

  const monthlyRate = yearly / 12 / 100;

  const monthlyPayment =
    (kredit * monthlyRate) /
    (1 - Math.pow(1 + monthlyRate, -month));

  monthlyPay.innerHTML = monthlyPayment.toFixed(2) + " ₼";

  const total = monthlyPayment * month + kom;
  totalPay.innerHTML = total.toFixed(2) + " ₼";
}


changeCarType("electric");