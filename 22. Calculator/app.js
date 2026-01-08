function add(val) {
    let res = document.getElementById("result");
    if (res.value == "0") {
        res.value = val;
    } else {
        res.value += val;
    }
}

function clearAll() {
    document.getElementById("result").value = "0";
}

function back() {
    let res = document.getElementById("result");
    if (res.value.length === 1) {
        res.value = "0";
    } else {
        res.value = res.value.slice(0, -1);
    }
}

function calculate() {
    let res = document.getElementById("result");
    try {
        res.value = eval(res.value);
    } catch {
        res.value = "Error";
    }
}



function sin() {
    result.value = Math.sin(toRadians(result.value));
}

function cos() {
    result.value = Math.cos(toRadians(result.value));
}

function tan() {
    result.value = Math.tan(toRadians(result.value));
}

function sqrt() {
    result.value = Math.sqrt(result.value);
}

function square() {
    result.value = Math.pow(result.value, 2);
}

function ln() {
    result.value = Math.log(result.value);
}

function exp() {
    result.value = Math.exp(result.value);
}



/* Helper function (degrees → radians) */
// function toRadians(deg) {
//     return deg * (Math.PI / 180);
// }


// function toggleSign() {
//     if (res.value !== "0") {
//         res.value = res.value * -1;
//     }
// }