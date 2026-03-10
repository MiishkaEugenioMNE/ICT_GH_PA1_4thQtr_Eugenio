//Conditional Statements
function identify_sign() {
    input1 = document.getElementById("input1").value;
    output = document.getElementById("output");

    if (input1 > 0) {
        document.getElementById("output").innerHTML = "The number is positive.";
    } else if (input1 == 0) {
        document.getElementById("output").innerHTML = "The number is zero.";
    } else {
        document.getElementById("output").innerHTML = "The number is negative.";
    }
}
function even_odd() {
    input2 = document.getElementById("input2").value;
    output = document.getElementById("output");

    if (input2 % 2 == 0) {
        window.alert("It is an even number")
    } else {
        window.alert("It is an odd number")
    }
}