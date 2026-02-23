document.addEventListener("DOMContentLoaded", function () {

    /* ================= LIGHTBOX ================= */

    const galleryImages = document.querySelectorAll(".gallery-grid img");
    const lightbox = document.getElementById("lightbox");

    if (lightbox) {
        const lightboxImg = lightbox.querySelector("img");

        galleryImages.forEach(img => {
            img.addEventListener("click", () => {
                lightbox.classList.add("active");
                lightboxImg.src = img.src;
            });
        });

        lightbox.addEventListener("click", () => {
            lightbox.classList.remove("active");
        });
    }

    /* ================= RESERVATION STORAGE ================= */

    const reservationForm = document.getElementById("reservationForm");
    const bookingMessage = document.getElementById("bookingMessage");

    if (reservationForm) {
        reservationForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const date = document.getElementById("date").value;
            const time = document.getElementById("time").value;
            const guests = document.getElementById("guests").value;

            if (!name || !phone || !date || !time || !guests) {
                bookingMessage.textContent = "Please fill all fields";
                bookingMessage.style.color = "red";
                return;
            }

            const reservation = {
                id: Date.now(),
                name,
                phone,
                date,
                time,
                guests
            };

            let reservations = JSON.parse(localStorage.getItem("cafeReservations")) || [];

            reservations.push(reservation);

            localStorage.setItem("cafeReservations", JSON.stringify(reservations));

            bookingMessage.textContent = "Table booked successfully ☕";
            bookingMessage.style.color = "green";

            reservationForm.reset();

            console.log("Stored Data:", reservations);
        });
    }

});
/* ===== Smooth Section Reveal Animation ===== */

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

sections.forEach((section) => {
  observer.observe(section);
});