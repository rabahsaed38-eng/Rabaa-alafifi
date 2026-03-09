const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        message.textContent = "تم إرسال رسالتك بنجاح!";
        form.reset();
    });
}
let size = 16

function zoomIn(){

size += 2

document.body.style.fontSize = size + "px"

}

function zoomOut(){

size -= 2

document.body.style.fontSize = size + "px"

}