import { modal } from "./modal.js"
import { AlertError } from "./alert-error.js"
import { notANumber, calculateIMC } from "./utils.js"

const form = document.querySelector('form')
const inputweight = document.querySelector('#weight')
const inputheight = document.querySelector('#height')

const modalWrapper = document.querySelector('.modal-wrapper')
const modalMessege = document.querySelector('.modal .title span')
const modalBtnClose = document.querySelector('.modal button.close')

inputweight.oninput = () => AlertError.close()
inputheight.oninput = () => AlertError.close()

form.onsubmit = event => {
    event.preventDefault()

    const weight = inputweight.value
    const height = inputheight.value

    const weightOrHeightIsNotANumber = notANumber(weight) || notANumber(height)

    if(weightOrHeightIsNotANumber) {
        AlertError.open()
        return; 
    }
    
    AlertError.close()

    const result = calculateIMC(weight, height)
    displayResultMessage(result)
}

function displayResultMessage(result){
    const message = `Seu IMC é de ${result}`

    modal.message.innerText = message
    modal.open()
}
