// Alert on form submission
function validateForm(event) {
    event.preventDefault();
    alert("Thank you for contacting us!");
}

document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", validateForm);
    }
});
