document.addEventListener("DOMContentLoaded", () => {
   // 1. CUSTOMER INFORMATION OBJECT
const customerInfo = {
    name: "",
    email: ""
};
   // 2. FORM FIELD OBJECT
const formFields = {
    name: document.getElementById("client-name"),
    email: document.getElementById("client-email"),
    pickupDate: document.getElementById("pickup-date"),
    requestType: document.getElementById("request-type")
};

   // 3. DYNAMIC CALENDAR VALIDATOR
// Prevents selecting past dates
const dateInput = document.getElementById("pickup-date");

if (dateInput) {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    const minDateString = `${year}-${month}-${day}`;

    dateInput.setAttribute("min", minDateString);
}

   // 4. SAVED CUSTOMER INFORMATION
const nameInput = document.getElementById("client-name");
const emailInput = document.getElementById("client-email");

const savedBubble = document.getElementById("saved-info-bubble");
const savedDetails = document.getElementById("saved-info-details");
const savedName = document.getElementById("saved-customer-name");
const savedEmail = document.getElementById("saved-customer-email");
const deleteButton = document.getElementById("delete-saved-info");

// Display saved information
function displaySavedInfo() {
    const name = localStorage.getItem("customerName");
    const email = localStorage.getItem("customerEmail");

    if (name && email && savedBubble) {
        savedName.textContent = name;
        savedEmail.textContent = email;
        savedBubble.classList.add("show");
    } else if (savedBubble) {
        savedBubble.classList.remove("show");
    }
}

// Call the function to display saved information
displaySavedInfo();
   
// Save information as customer types
function saveCustomerInfo() {
    localStorage.setItem("customerName", nameInput.value.trim());
    localStorage.setItem("customerEmail", emailInput.value.trim());
}

nameInput.addEventListener("input", saveCustomerInfo);
emailInput.addEventListener("input", saveCustomerInfo);

// Show saved information when page loads
displaySavedInfo();

// Click saved information to fill in fields
function useSavedInfo() {
    nameInput.value = localStorage.getItem("customerName") || "";
    emailInput.value = localStorage.getItem("customerEmail") || "";
    savedBubble.classList.remove("show");
}

savedDetails.addEventListener("click", useSavedInfo);

// Allow keyboard selection
savedDetails.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        useSavedInfo();
    }
});

// Delete saved information using X
deleteButton.addEventListener("click", () => {
    localStorage.removeItem("customerName");
    localStorage.removeItem("customerEmail");
    savedBubble.classList.remove("show");
});

   // 5. CONTACT & PRE-ORDER FORM SUBMISSION HANDLER
const preorderForm = document.querySelector("form");

if (preorderForm) {
    preorderForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const clientName = document
            .getElementById("client-name")
            .value
            .trim();

        const requestTypeElement =
            document.getElementById("request-type");

        const selectedTypeText =
            requestTypeElement.options[
                requestTypeElement.selectedIndex
            ].text;

        alert(
            `Thank you, ${clientName}!\n\n` +
            `Your request for "${selectedTypeText}" has been received. ` +
            `Our team will review your order details and respond via ` +
            `email within 24 hours.`
        );

        preorderForm.reset();
    });
}

    });
