welcomeMessage();


function welcomeMessage() {
    let userName = prompt("Welcome to Sat Finance Company! Please enter your name:");

    if (userName === '' || userName === null) {
        userName = "Guest";
    }

    document.getElementById("welcome-speech").innerText =
        "Welcome to Sat Finance, " + userName + "!";
}

function submitMessage() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let number = document.getElementById("number").value;
    let message = document.getElementById("message").value;

    if (!name || !email || !number || !message) {
        alert("Please complete all fields.");
        return;
    }

    document.getElementById("outName").innerText = name;
    document.getElementById("outEmail").innerText = email;
    document.getElementById("outNumber").innerText = number;
    document.getElementById("outMessage").innerText = message;

    document.getElementById("outputBox").classList.remove("hidden");
}
