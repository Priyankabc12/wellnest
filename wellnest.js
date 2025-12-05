// LOGIN EMAIL VALIDATION
const loginEmail = document.getElementById("loginEmail");
const loginError = document.getElementById("loginError");

loginEmail.addEventListener("input", function () {
    if (loginEmail.value.includes("@")) {
        loginError.textContent = "";
    } else {
        loginError.textContent = "Invalid email format";
    }
});



// BMI CALCULATOR (with cat.)
const bmiBtn = document.getElementById("bmiBtn");
const bmiResult = document.getElementById("bmiResult");
const bmiWelcome = document.getElementById("bmiWelcome");

bmiBtn.addEventListener("click", function () {
    let weight = document.getElementById("bmiWeight").value;
    let height = document.getElementById("bmiHeight").value;

    if (weight === "" || height === "") {
        bmiResult.textContent = "Please enter both values.";
        bmiWelcome.textContent = "";
        return;
    }

    // height cm → meters
    height = height / 100;

    let bmi = (weight / (height * height)).toFixed(1);

    // BMI Category
    let category = "";

    if (bmi < 18.5) {
        category = "Underweight";
    }
    else if (bmi >= 18.5 && bmi < 25) {
        category = "Normal";
    }
    else if (bmi >= 25 && bmi < 30) {
        category = "Overweight";
    }
    else {
        category = "Obese";
    }

    // Display result
    bmiResult.textContent = `Your BMI: ${bmi} (${category})`;

    // Welcome message
    bmiWelcome.textContent = "Welcome! Your BMI has been successfully calculated.";
});
