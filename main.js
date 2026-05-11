// ================= NAVIGATION =================
const navItems = document.getElementById("nav__items");
const openNavBtn = document.getElementById("open__nav-btn");
const closeNavBtn = document.getElementById("close__nav-btn");

if (navItems && openNavBtn && closeNavBtn) {

  // OPEN NAV
  openNavBtn.addEventListener("click", () => {
    navItems.classList.add("show-nav");

    openNavBtn.style.display = "none";
    closeNavBtn.style.display = "inline-block";
  });

  // CLOSE NAV
  const closeNav = () => {
    navItems.classList.remove("show-nav");

    closeNavBtn.style.display = "none";
    openNavBtn.style.display = "inline-block";
  };

  // CLOSE BUTTON
  closeNavBtn.addEventListener("click", closeNav);

  // CLOSE ON LINK CLICK
  document.querySelectorAll("#nav__items a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  // FIX INITIAL STATE
  closeNavBtn.style.display = "none";
}

// ================== TESTIMONIALS (Swiper.js) ==================
if (typeof Swiper !== "undefined") {
  new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 30,

    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },

    breakpoints: {
      600: {
        slidesPerView: 2,
      },

      1024: {
        slidesPerView: 3,
      },
    },
  });
}

// ================== WHATSAPP APPOINTMENT FORM ==================
const appointmentForm = document.querySelector("#appointmentForm");

if (appointmentForm) {
  appointmentForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Form Values
    const name = document.querySelector("#name")?.value.trim();
    const phone = document.querySelector("#phone")?.value.trim();
    const date = document.querySelector("#date")?.value;
    const doctor = document.querySelector("#doctor")?.value;
    const message = document.querySelector("#message")?.value.trim();

    // Validation
    if (!name) {
      alert("Please enter your name.");
      return;
    }

    if (!phone || !/^[0-9]{10,15}$/.test(phone)) {
      alert("Please enter a valid phone number.");
      return;
    }

    if (!date) {
      alert("Please select a preferred date.");
      return;
    }

    if (!doctor) {
      alert("Please select a doctor.");
      return;
    }

    // Clinic WhatsApp Number
    const clinicNumber = "923001234567"; // Replace with your real number

    // WhatsApp Message
    const whatsappMessage = `
🐾 New Appointment Request 🐾

👤 Name: ${name}
📞 Phone: ${phone}
📅 Preferred Date: ${date}
👨‍⚕️ Doctor: ${doctor}
📝 Message: ${message || "N/A"}
`;

    // Encode & Open WhatsApp
    const encodedMessage = encodeURIComponent(whatsappMessage);

    const whatsappURL = `https://wa.me/${clinicNumber}?text=${encodedMessage}`;

    window.open(whatsappURL, "_blank");

    // Optional: Reset Form
    appointmentForm.reset();
  });
}