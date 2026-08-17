const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const existingMessage = contactForm.querySelector(".form-success");
    if (existingMessage) {
      existingMessage.remove();
    }

    const successMessage = document.createElement("p");
    successMessage.className = "form-success";
    successMessage.textContent = "Thanks! This is a demo form, so nothing was actually sent yet.";
    contactForm.appendChild(successMessage);

    contactForm.reset();
  });
}
