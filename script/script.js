// Toggle Menu
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Contact Form
const form = document.getElementById("contact-form");
const msg = document.getElementById("form-message");

if(form){
  form.addEventListener("submit", e => {
    e.preventDefault();
    msg.textContent = "✅ Thanks! Your message has been sent.";
    msg.style.color = "green";
    form.reset();
  });
}
