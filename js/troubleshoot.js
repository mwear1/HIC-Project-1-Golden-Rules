const questionSelect = document.querySelector("#questionSelect");
let success = document.getElementById("success");
let fail = document.getElementById("fail");
const networkStatus = document.querySelector("#network-status");

// Update troubleshooting steps whenever the user makes a selection.
questionSelect.addEventListener("change", selectQuestion);


// Hide all troubleshooting steps until an issue is selected.
selectQuestion();

function selectQuestion(){
    var selectedQuestion = questionSelect.value;

    if (selectedQuestion === "screen"){
        hide();
        troubleshootScreen();
    }
    else if (selectedQuestion === "internet"){
        hide();
        troubleshootInternet();
    }
    else if (selectedQuestion === "heat"){
        hide();
        troubleshootHeat();
    }
    else {
        hide();
    }
}

function hide(){
    success.style.display = "none";
    fail.style.display = "none";
    screen1.style.display = "none";
    screen2.style.display = "none";
    internet1.style.display = "none";
    internet2.style.display = "none";
    heat1.style.display = "none";
    heat2.style.display = "none";
}

// ----------------------------------------------------------
// STATE ADDITION: Offline / Online states
// ----------------------------------------------------------

// STATE ADDITION:
// Display a network connection status message
function showNetworkStatus(message, statusType) {
    // Make sure the network status element exists
    if (networkStatus === null) { return; }

    // Update the message displayed to the user
    networkStatus.textContent = message;

    // Apply the appropriate CSS class
    networkStatus.className = "network-status " + statusType;

    // Make network notification visible
    networkStatus.hidden = false;
}

// STATE ADDITION:
// Display an offline message when connection is lost
window.addEventListener("offline", function () {
    showNetworkStatus(
        "You're offline. Showing saved troubleshooting steps.",
        "network-offline"
    );
});

// STATE ADDITION:
// Displays a message when connection returns
window.addEventListener("online", function () {
    showNetworkStatus(
        "You're back online. Your internet connection has been restored.",
        "network-online"
    );
});

// STATE ADDITION:
// Checks if page was opened while already offline
if (!navigator.onLine) {
    showNetworkStatus(
        "You're offline. Showing saved troubleshooting steps.",
        "network-offline"
    );
}