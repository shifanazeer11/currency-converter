const BASE_URL = "https://latest.currency-api.pages.dev/v1/currencies";

const dropdown = document.querySelectorAll(".dropDown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const amountInput = document.querySelector(".amount input");

for (let select of dropdown) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.value = currCode;
    newOption.innerHTML = currCode;
    select.append(newOption);
  }

  // set default currency  (from = USD, to = PKR)
  if (select.name === "from") {
    select.value = "USD";
  } else {
    select.value = "PKR";
  }

  updateFlag(select);

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

function updateFlag(element) {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
}

btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

amountInput.addEventListener("keyup", (evt) => {
  if (evt.key === "Enter") {
    updateExchangeRate();
  }
});

function updateExchangeRate() {
  let amountVal = amountInput.value;

  if (amountVal === "" || amountVal < 1) {
    amountVal = 1;
    amountInput.value = "1";
  }

  let from = fromCurr.value.toLowerCase();
  let to = toCurr.value.toLowerCase();


  const URL = `${BASE_URL}/${from}.json`;

  msg.innerText = "Loading...";

  fetch(URL)
    .then((res) => res.json())
    .then((data) => {
      let rate = data[from][to];
      let finalAmount = (amountVal * rate).toFixed(2);
      msg.innerText = `${amountVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
    })
    .catch((err) => {
      console.log(err);
      msg.innerText = "try again.";
    });
}
window.addEventListener("load", () => {
  updateExchangeRate();
});
