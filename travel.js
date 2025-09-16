// =================== SIGN-IN MODAL ===================
const signinBtn = document.querySelector(".signin");

signinBtn.addEventListener("click", () => {
  const modal = document.createElement("div");
  modal.style.position = "fixed";
  modal.style.top = "0";
  modal.style.left = "0";
  modal.style.width = "100%";
  modal.style.height = "100%";
  modal.style.backgroundColor = "rgba(0,0,0,0.5)";
  modal.style.display = "flex";
  modal.style.alignItems = "center";
  modal.style.justifyContent = "center";
  modal.style.zIndex = "10000";

  modal.innerHTML = `
    <div style="background:white; padding:30px; border-radius:10px; width:300px; text-align:center; position: relative;">
      <h2>Sign In</h2>
      <div style="margin-bottom:10px;">
        <input type="email" id="email" placeholder="Email" style="width:100%; padding:10px;" />
        <small id="email-error" style="color:red; display:none;">Please enter a valid email</small>
      </div>
      <div style="margin-bottom:10px;">
        <input type="password" id="password" placeholder="Password" style="width:100%; padding:10px;" />
        <small id="pass-error" style="color:red; display:none;">Please enter your password</small>
      </div>
      <button id="submitSignin" style="padding:10px 20px; margin-top:10px;">Sign In</button>
      <p style="margin-top:10px;">Don't have an account? <a href="#">Sign Up</a></p>
      <span id="closeModal" style="position:absolute; top:5px; right:10px; cursor:pointer;">✖</span>
    </div>
  `;

  document.body.appendChild(modal);

  // Close modal
  document.getElementById("closeModal").addEventListener("click", () => {
    document.body.removeChild(modal);
  });

  document.getElementById("submitSignin").addEventListener("click", () => {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const emailError = document.getElementById("email-error");
    const passError = document.getElementById("pass-error");

    let valid = true;

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      emailError.style.display = "block";
      valid = false;
    } else {
      emailError.style.display = "none";
    }

    // Validate password
    if (!password) {
      passError.style.display = "block";
      valid = false;
    } else {
      passError.style.display = "none";
    }

    if (valid) {
      alert("Sign in successful!"); // optional success message
      document.body.removeChild(modal);
    }
  });
});

// =================== FLIGHT/HOTEL TAB SWITCH ===================
const tabs = document.querySelectorAll(".search-tab");
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
  });
});

// =================== FORM VALIDATION WITH NOTIFY ===================
function createNotification(input, message) {
  let notif = input.nextElementSibling;
  if (!notif || !notif.classList.contains("notify")) {
    notif = document.createElement("small");
    notif.classList.add("notify");
    notif.style.color = "red";
    notif.style.display = "block";
    notif.style.marginTop = "5px";
    input.parentNode.appendChild(notif);
  }
  notif.innerText = message;
}

function clearNotification(input) {
  const notif = input.nextElementSibling;
  if (notif && notif.classList.contains("notify")) {
    notif.style.display = "none";
  }
}

function validateForm(form) {
  const inputs = form.querySelectorAll("input, select");
  let valid = true;

  inputs.forEach(input => {
    clearNotification(input);
    if (!input.value) {
      createNotification(input, `${input.previousElementSibling.innerText} is required`);
      valid = false;
    } else if (input.type === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value)) {
        createNotification(input, "Enter a valid email");
        valid = false;
      }
    }
  });

  if (valid) {
    alert("Form submitted successfully!");
  }

  return valid;
}

// Flight search form
document.querySelector(".search-form").addEventListener("submit", (e) => {
  e.preventDefault();
  validateForm(e.target);
});

// Booking form
document.querySelector(".booking-form").addEventListener("submit", (e) => {
  e.preventDefault();
  validateForm(e.target);
});

// Destination buttons
document.querySelectorAll(".dest-button").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Booking request received for this destination!");
  });
});

// =================== REVIEWS SLIDER ===================
let currentSlide = 0;
const slides = document.querySelectorAll(".review-card");
const dots = document.querySelectorAll(".slider-dot");

function goToSlide(index) {
  currentSlide = index;
  const slider = document.querySelector(".review-slider");
  slider.style.transform = `translateX(-${index * 100}%)`;

  dots.forEach(dot => dot.classList.remove("active"));
  dots[index].classList.add("active");
}

// Automatic slide
setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  goToSlide(currentSlide);
}, 5000);

// Expose function for dots
window.goToSlide = goToSlide;

// =================== OPTIONAL: SCROLLREVEAL ===================
if (typeof ScrollReveal !== "undefined") {
  const scrollRevealOption = {
    origin: "bottom",
    distance: "50px",
    duration: 1000,
  };

  ScrollReveal().reveal(".destinations-card", { ...scrollRevealOption, interval: 500 });
  ScrollReveal().reveal(".review-card", { ...scrollRevealOption, interval: 500 });
}
