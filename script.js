// ===============================
// STUDENT REGISTRATION
// ===============================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = registerForm.elements["name"].value;
        const email = registerForm.elements["email"].value;
        const password = registerForm.elements["password"].value;
        const confirmPassword = registerForm.elements["confirmPassword"].value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        if (localStorage.getItem(email)) {
            alert("This email is already registered!");
            return;
        }

        const student = {
            name: name,
            email: email
        };

        localStorage.setItem(email, JSON.stringify(student));

        alert("Registration successful! Please login.");
        window.location.href = "login.html";
    });
}


// ===============================
// STUDENT LOGIN
// ===============================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = loginForm.elements["email"].value;
        const studentData = localStorage.getItem(email);

        if (!studentData) {
            alert("Student not registered! Please register first.");
            return;
        }

        const student = JSON.parse(studentData);

        alert("Login successful! Welcome " + student.name);

        localStorage.setItem("loggedInStudent", email);

        window.location.href = "index.html";
    });
}


// ===============================
// LOGOUT
// ===============================

function logout() {
    if (confirm("Are you sure you want to logout?")) {
        localStorage.removeItem("loggedInStudent");
        window.location.href = "login.html";
    }
}


// ===============================
// CAMPUS MAP
// ===============================

const mapElement = document.getElementById("map");

if (mapElement && typeof L !== "undefined") {

    window.campusMap = L.map("map").setView(
        [13.01037, 76.12081], 16
    );

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution: "&copy; OpenStreetMap contributors"
        }
    ).addTo(window.campusMap);

    L.marker([13.01037, 76.12081])
        .addTo(window.campusMap)
        .bindPopup("Government Engineering College, Hassan")
        .openPopup();
}


// ===============================
// FIND ROUTE
// ===============================

function findRoute() {

    const startElement = document.getElementById("start");
    const endElement = document.getElementById("end");
    const result = document.getElementById("routeResult");

    if (!startElement || !endElement || !result) return;

    const start = startElement.value;
    const end = endElement.value;

    if (!start || !end) {
        result.textContent = "Please select both locations!";
        return;
    }

    if (start === end) {
        result.textContent = "Choose two different locations!";
        return;
    }

    const locations = {
        main: "Main Gate",
        library: "Library",
        boys:"boys Hostel",
        girls:"girls Hostel",
        
    };

    if (!locations[start] || !locations[end]) {
        result.textContent = "Invalid location selected!";
        return;
    }

    const route = {
        start: locations[start],
        end: locations[end],
        date: new Date().toLocaleString()
    };

    const history = JSON.parse(
        localStorage.getItem("navigationHistory") || "[]"
    );

    history.unshift(route);

    localStorage.setItem(
        "navigationHistory",
        JSON.stringify(history)
    );

    result.innerHTML =
    "<strong>Starting Point:</strong> " + route.start +
    "<br><strong>Destination:</strong> " + route.end +
    "<br><strong>Status:</strong> Route selected successfully!";

    displayHistory();

    if (window.campusMap) {
        window.campusMap.setView(
            [13.01037, 76.12081], 17
        );
    }
}


function showGoogleDirections() {

    const start = document.getElementById("start").value;
    const end = document.getElementById("end").value;

    if (!start || !end) {
        alert("Please select both locations!");
        return;
    }

    if (start === end) {
        alert("Select two different locations!");
        return;
    }

    // Campus locations
    const locations = {

        main: "Main Gate, Government Engineering College Hassan, Karnataka",

        library: "Library, Government Engineering College Hassan, Karnataka",

        cse: "CSE Department, Government Engineering College Hassan, Karnataka",

        // Exact hostel coordinates
        boys: "13.0091429, 76.1200884",

        girls: "13.0102014, 76.1192874",

        principal: "Principal Office, Government Engineering College Hassan, Karnataka",

        auditorium: "Auditorium, Government Engineering College Hassan, Karnataka"
    };

    const origin = locations[start];
    const destination = locations[end];

    if (!origin || !destination) {
        alert("Invalid location selected!");
        return;
    }

    // Generate Google Maps walking directions
    const url =
        "https://www.google.com/maps/dir/?api=1" +
        "&origin=" + encodeURIComponent(origin) +
        "&destination=" + encodeURIComponent(destination) +
        "&travelmode=walking";

    window.open(url, "_blank");

}

   // ===============================
// SHOW COLLEGE LOCATION
// ===============================

function showCollegeLocation() {

    if (window.campusMap) {
        window.campusMap.setView(
            [13.01037, 76.12081], 17
        );
    }
}


// ===============================
// RESET MAP
// ===============================

function resetCampusMap() {

    if (window.campusMap) {
        window.campusMap.setView(
            [13.01037, 76.12081], 16
        );
    }
}


// ===============================
// CLEAR ROUTE
// ===============================

function clearRoute() {

    const start = document.getElementById("start");
    const end = document.getElementById("end");
    const result = document.getElementById("routeResult");

    if (start) start.value = "";
    if (end) end.value = "";
    if (result) result.textContent = "";
}


// ===============================
// NAVIGATION HISTORY
// ===============================

function displayHistory() {

    const historyList = document.getElementById("historyList");

    if (!historyList) return;

    const history = JSON.parse(
        localStorage.getItem("navigationHistory") || "[]"
    );

    historyList.innerHTML = "";

    if (history.length === 0) {
        historyList.textContent = "No navigation history yet.";
        return;
    }

    history.forEach(function(item) {

        const li = document.createElement("li");

        li.textContent =
            item.start + " → " +
            item.end + " (" + item.date + ")";

        historyList.appendChild(li);
    });
}


function clearHistory() {

    localStorage.removeItem("navigationHistory");
    displayHistory();
}


// ===============================
// SEARCH CAMPUS FACILITIES
// ===============================

function searchFacilities() {

    const searchInput = document.getElementById("facilitySearch");

    if (!searchInput) return;

    const search = searchInput.value.toLowerCase();
    const cards = document.querySelectorAll(".facility-card");

    cards.forEach(function(card) {

        const text = card.textContent.toLowerCase();

        card.style.display =
            text.includes(search) ? "block" : "none";
    });
}


// ===============================
// WELCOME STUDENT
// ===============================

const welcomeStudent = document.getElementById("welcomeStudent");

if (welcomeStudent) {

    const email = localStorage.getItem("loggedInStudent");

    if (email) {

        const studentData = localStorage.getItem(email);

        if (studentData) {
            const student = JSON.parse(studentData);
            welcomeStudent.textContent =
                "Welcome, " + student.name + "!";
        }
    }
}


// ===============================
// LOGIN PROTECTION
// ===============================

if (
    document.body.classList.contains("home-page") &&
    !localStorage.getItem("loggedInStudent")
) {
    alert("Please login first!");
    window.location.href = "login.html";
}


// ===============================
// LOAD HISTORY
// ===============================

displayHistory();
// VOICE NAVIGATION - START AND DESTINATION

let recognition;

function startVoiceNavigation() {
    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        document.getElementById("voiceResult").innerText =
            "Please use Google Chrome for voice recognition.";
        return;
    }

    recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = function(event) {

        let command = event.results[0][0].transcript.toLowerCase();

        document.getElementById("voiceResult").innerText =
            "You said: " + command;

        const locations = {
            "main gate": "main",
            "library": "library",
            "cse": "cse",
            "cse department": "cse",
            "boys hostel":" boys ",
            "girls hostel":"girls ",
            "principal office": "principal",
            "principal": "principal",
            "auditorium": "auditorium"
        };

        let startMatch = null;
        let endMatch = null;

        for (let place in locations) {
            if (command.includes(place)) {
                if (!startMatch) {
                    startMatch = locations[place];
                } else {
                    endMatch = locations[place];
                    break;
                }
            }
        }

        if (startMatch && endMatch) {

            document.getElementById("start").value = startMatch;
            document.getElementById("end").value = endMatch;

            document.getElementById("voiceResult").innerText =
                "Starting point and destination selected! Click Find Route.";

        } else {
            document.getElementById("voiceResult").innerText =
                "Please say: From Main Gate to Library.";
        }
    };

    recognition.onerror = function() {
        document.getElementById("voiceResult").innerText =
            "Voice recognition error. Please try again.";
    };

    recognition.start();

    document.getElementById("voiceResult").innerText =
        "Listening... Say your starting point and destination.";
}

function stopVoiceNavigation() {
    if (recognition) {
        recognition.stop();
        document.getElementById("voiceResult").innerText =
            "Voice navigation stopped.";
    }
}
function speakSelectedLocations() {

    const startSelect = document.getElementById("start");
    const endSelect = document.getElementById("end");

    if (!startSelect || !endSelect) {
        console.error("Starting or destination dropdown not found.");
        return;
    }

    const start = startSelect.value
        ? startSelect.options[startSelect.selectedIndex].text.trim()
        : "";

    const end = endSelect.value
        ? endSelect.options[endSelect.selectedIndex].text.trim()
        : "";

    document.getElementById("spokenStart").textContent =
        start || "Not selected yet";

    document.getElementById("spokenDestination").textContent =
        end || "Not selected yet";

    if (!start || !end) {
        return;
    }

    if (!("speechSynthesis" in window)) {
        alert("Voice is not supported in this browser.");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(
        `Starting point is ${start}. Your destination point is ${end}.`
    );

    speech.lang = "en-IN";
    speech.rate = 0.9;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}


// Detect starting point selection
document.getElementById("start")
    .addEventListener("change", speakSelectedLocations);

// Detect destination selection
document.getElementById("end")
    .addEventListener("change", speakSelectedLocations);

    function testVoice() {
    const msg = new SpeechSynthesisUtterance(
        "Welcome to Government Engineering College Hassan"
    );

    msg.lang = "en-IN";

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(msg);
}


function startVoiceNavigation() {

    if (!("speechSynthesis" in window)) {
        alert("Voice is not supported in this browser.");
        return;
    }

    let startSelect = document.getElementById("start");
    let endSelect = document.getElementById("end");

    let start = startSelect.options[startSelect.selectedIndex].text;
    let end = endSelect.options[endSelect.selectedIndex].text;

    if (startSelect.value === "" || endSelect.value === "") {
        alert("Please select both starting point and destination!");
        return;
    }

    window.speechSynthesis.cancel();

    let message = new SpeechSynthesisUtterance(
        "Your starting point is " + start +
        ". Your destination is " + end +
        ". Please follow the route."
    );

    message.lang = "en-IN";
    message.rate = 0.9;
    message.volume = 1;

    window.speechSynthesis.speak(message);
}

function stopVoiceNavigation() {
    window.speechSynthesis.cancel();
}

function stopVoiceNavigation() {
    window.speechSynthesis.cancel();
}
document.getElementById("registerForm").addEventListener("submit", function(event) {

    let password = document.querySelector('input[name="password"]').value;

    let confirmPassword = document.querySelector('input[name="confirmPassword"]').value;

    if (password.length !== 8) {
        event.preventDefault();
        alert("Password must be exactly  8 characters!");
        return;
    }

    if (password!== confirmPassword) {
        event.preventDefault();
        alert("Passwords do not match!");
        return;
    }

});