(function () {
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      burger.classList.toggle("is-open");
      nav.classList.toggle("is-open");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        burger.classList.remove("is-open");
        nav.classList.remove("is-open");
      });
    });
  }

  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Спасибо! Заявка принята. Мы перезвоним вам в ближайшее время.");
      form.reset();
    });
  }

  var sliderRoot = document.querySelector("[data-slider]");
  if (!sliderRoot) return;

  var track = sliderRoot.querySelector("[data-slider-track]");
  var prevBtn = sliderRoot.querySelector("[data-slider-prev]");
  var nextBtn = sliderRoot.querySelector("[data-slider-next]");
  var dotsContainer = sliderRoot.querySelector("[data-slider-dots]");
  if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

  var slides = track.querySelectorAll(".slide");
  var total = slides.length;
  var index = 0;
  var autoplayId = null;

  function goTo(i) {
    index = ((i % total) + total) % total;
    track.style.transform = "translateX(-" + index * 100 + "%)";
    dotsContainer.querySelectorAll(".slider__dot").forEach(function (dot, j) {
      dot.setAttribute("aria-current", j === index ? "true" : "false");
    });
  }

  function next() {
    goTo(index + 1);
  }

  function prev() {
    goTo(index - 1);
  }

  for (var d = 0; d < total; d++) {
    (function (j) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "slider__dot";
      dot.setAttribute("aria-label", "Слайд " + (j + 1));
      dot.addEventListener("click", function () {
        goTo(j);
        resetAutoplay();
      });
      dotsContainer.appendChild(dot);
    })(d);
  }
  goTo(0);

  nextBtn.addEventListener("click", function () {
    next();
    resetAutoplay();
  });
  prevBtn.addEventListener("click", function () {
    prev();
    resetAutoplay();
  });

  function resetAutoplay() {
    if (autoplayId) clearInterval(autoplayId);
    autoplayId = setInterval(next, 6000);
  }

  resetAutoplay();

  sliderRoot.addEventListener("mouseenter", function () {
    if (autoplayId) clearInterval(autoplayId);
    autoplayId = null;
  });
  sliderRoot.addEventListener("mouseleave", resetAutoplay);
})();
