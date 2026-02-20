document.getElementById("alertBtn").addEventListener("click", () => {
  Swal.fire(
    "Erfolg!",
    "Dein Projekt funktioniert 🎉",
    "success"
  );
});
new Swiper(".swiper", {
  loop: true,
  pagination: { el: ".swiper-pagination" },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev"
  }
});
