const textColorInput = document.querySelector('#text-color');
const borderColorInput = document.querySelector('#border-color');
document.querySelector('#update-css').addEventListener('click', () => {
    if (/#[\dabcdef]{6}/i.test(textColorInput.value) && /#[\dabcdef]{6}/i.test(borderColorInput.value)) {
        for (let e of document.querySelectorAll('.dummy-text')) {
            e.style.color = textColorInput.value;
            e.style.border = '2px solid ' + borderColorInput.value;
        }
    } else {
        alert('Please ensure both text color and border color are in the form: #dddddd where d is a valid hexadecimal digit.');
    }
})