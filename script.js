function showFront(){

document.body.className="front-bg"

login.classList.add("hidden")
front.classList.remove("hidden")

}

function showBooklet(){

document.body.className="booklet-bg"

front.classList.add("hidden")
booklet.classList.remove("hidden")

}

function showRevaluation(){

document.body.className="revaluation-bg"

booklet.classList.add("hidden")
revaluation.classList.remove("hidden")

}

function showPayment(){

document.body.className="payment-bg"

revaluation.classList.add("hidden")
payment.classList.remove("hidden")

}

function success(){

alert("Revaluation Request Submitted Successfully\nReference ID: REV20260045")

location.reload()

}

function reload(){

location.reload()

}