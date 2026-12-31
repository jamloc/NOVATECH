
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Mobile navigation
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close navigation after selecting a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});

// Update copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Contact form: prepare an email
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value.trim();

  const emailBody = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Service: ${subject}`,
    "",
    message
  ].join("\n");

  const mailtoLink =
    `mailto:hello@novatech.example?subject=${encodeURIComponent(
      "Website enquiry: " + subject
    )}&body=${encodeURIComponent(emailBody)}`;

  formMessage.textContent =
    "Opening your email application to prepare the message.";

  window.location.href = mailtoLink;
});
