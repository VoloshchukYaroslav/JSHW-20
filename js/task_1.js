document.addEventListener("keydown", (e) => {
  const gallery = document.querySelector(".gallery");
  const scrollAmount = 320; // ширина зображення + відступ

  if (e.key === "ArrowRight") {
    gallery.scrollBy({ left: scrollAmount, behavior: "smooth" });
  } else if (e.key === "ArrowLeft") {
    gallery.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  }
});
