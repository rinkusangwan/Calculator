let display = document.querySelector("#display");

function sinf() {
    display.value = Math.sin(parseFloat(display.value) * Math.PI / 180); // degree mode
}

function cosf() {
    display.value = Math.cos(parseFloat(display.value) * Math.PI / 180);
}

function tanf() {
    display.value = Math.tan(parseFloat(display.value) * Math.PI / 180);
}

function sqrf() {
    display.value = Math.sqrt(parseFloat(display.value));
}
