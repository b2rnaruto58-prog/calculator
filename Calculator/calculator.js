function appendValue(value) {
    document.getElementById("screen").value += value;
}

function clearDisplay() {
    document.getElementById("screen").value = "";
}

function deleteLast() {
    let display = document.getElementById("screen");
    display.value = display.value.slice(0,-1);
}

function calculate() {
    let display = document.getElementById("screen");
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "error";
    }
}
