function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === "admin" && pass === "admin123") {
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("dashboard").classList.remove("hidden");
        loadChart();
    } else {
        alert("❌ Invalid Admin ID or Password");
    }
}

function loadChart() {
    new Chart(document.getElementById("chart"), {
        type: "bar",
        data: {
            labels: ["Public Services", "Infrastructure", "Amenities"],
            datasets: [{
                label: "Smart City Overview",
                data: [3, 3, 3],
                backgroundColor: ["#4caf50", "#ff9800", "#2196f3"]
            }]
        }
    });
}