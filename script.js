const scriptURL = "https://script.google.com/macros/s/AKfycbyuMl9kd0LKzGo-0NzCEcS1ERsQNFx7JSmtpBtcOtVtt36o2dslFgGIi3HU7HObLrFTLg/exec";
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

// Toggle menu on hamburger click
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("nav-active");
});

// Close menu when any nav link is clicked (mobile)
document.querySelectorAll("#nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    if(navLinks.classList.contains("nav-active")) {
      navLinks.classList.remove("nav-active");
    }
  });
});


// Open & Close Popup
function openPopup() {
  document.getElementById("popupForm").style.display = "flex";
}

function closePopup() {
  document.getElementById("popupForm").style.display = "none";
}

// Form Submission
document.getElementById("appointmentForm").addEventListener("submit", function(e) {
  e.preventDefault();
  
  const formData = {
    name: this.name.value,
    email: this.email.value,
    phone: this.phone.value,
    message: this.message.value
  };

  fetch(scriptURL, {
    method: "POST",
    body: JSON.stringify(formData),
    headers: { 'Content-Type': 'application/json' }
  })
  .then(res => res.json())
  .then(data => {
    alert("✅ Appointment saved successfully!");
    this.reset();
    closePopup();
  })
  .catch(err => {
    alert("❌ Error saving appointment: " + err);
  });
});
