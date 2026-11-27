function validateLogin() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let message = document.getElementById("loginMessage");
    let studentDetails = document.getElementById("studentDetails");

    if (username === "Sathyabama" && password === "123") {

        message.style.color = "green";
        message.innerHTML = "Valid Login!";
        studentDetails.disabled = false;
        document.getElementById("studentName").focus();

    } else {

        message.style.color = "red";
        message.innerHTML = "Invalid Username or Password!";
        studentDetails.disabled = true;
    }
}

document.getElementById("username").addEventListener("input", function () {
    document.getElementById("studentDetails").disabled = true;
    document.getElementById("loginMessage").innerHTML = "";
});

document.getElementById("password").addEventListener("input", function () {
    document.getElementById("studentDetails").disabled = true;
    document.getElementById("loginMessage").innerHTML = "";
});

document.getElementById("registrationForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let age = Number(document.getElementById("age").value);
    let phone = document.getElementById("phone").value;

    let success = document.getElementById("successMessage");

    if (age <= 0 || age >= 30) {
        alert("Age must be below 30!");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Phone number must contain exactly 10 digits!");
        return;
    }

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username !== "Sathyabama" || password !== "123") {
        alert("Please enter valid login credentials!");
        return;
    }

    success.innerHTML = "Registration Successful!";

    success.style.color = "green";

    alert("Registered Successfully!");

    this.reset();

    document.getElementById("studentDetails").disabled = true;
    document.getElementById("loginMessage").innerHTML = "";
});
