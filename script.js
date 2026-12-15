
// Creating an empty array
let registrations = [];

// Getting HTML elements
const form = document.getElementById("registrationForm");
const registrationList = document.getElementById("registrationList");
const message = document.getElementById("message");

const eventSelect = document.getElementById("event");

// Selecting an event from the event listing
document.querySelectorAll(".event-link").forEach(function(link) {

    link.addEventListener("click", function() {
        eventSelect.value = this.dataset.event;
    });

});

// Form submission
form.addEventListener("submit", function(e) {

    // Preventing page refresh
    e.preventDefault();

    // Getting input values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let event = eventSelect.value;

    // Creating student object
    let student = {
        name: name,
        email: email,
        event: event
    };

    // Adding student object to array
    registrations.push(student);

    // Displaying registrations
    displayRegistrations();

    // Success message
    message.innerText = "Registration successful!";

    // Clearing form
    form.reset();

    // Display array in console
    console.log(registrations);

});


// Function to display registered students
function displayRegistrations() {

    // Clearing previous table data
    registrationList.innerHTML = "";

    // Loop through array
    registrations.forEach(function(student) {

        // Creating table row
        let row = document.createElement("tr");

        // Creating table cells
        let nameCell = document.createElement("td");
        let emailCell = document.createElement("td");
        let eventCell = document.createElement("td");

        // Adding student details
        nameCell.innerText = student.name;
        emailCell.innerText = student.email;
        eventCell.innerText = student.event;

        // Adding cells to row
        row.appendChild(nameCell);
        row.appendChild(emailCell);
        row.appendChild(eventCell);

        // Adding row to table
        registrationList.appendChild(row);

    });

}
