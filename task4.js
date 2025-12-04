function reverseDigits() {
    // Get input value
    const inputElement = document.getElementById("numberinput");
    const outputElement = document.getElementById("output");
    const errorElement = document.getElementById("error");

    // Clear previous messages
    outputElement.innerHTML = "";
    errorElement.innerHTML = "";

    let num = inputElement.value;

    // Validation: check if input is empty
    if (num === "") {
        errorElement.innerHTML = "<p style='color:red;'>⚠️ Please enter a number!</p>";
        return;
    }

    // Convert to integer
    num = parseInt(num, 10);

    // Reverse digits
    let isNegative = num < 0;
    let reversed = Math.abs(num).toString().split("").reverse().join("");

    // Convert back to number
    reversed = parseInt(reversed, 10);

    if (isNegative) {
        reversed = -reversed;
    }

    // Display result
    outputElement.innerHTML = `<p>✅ Reversed Number: <strong>${reversed}</strong></p>`;
}