(function () {
  var images = [
    {
      src: "/images/trango-towers/001-1.jpg",
      alt: "Black-and-white photograph of the Trango Towers mountain massif"
    },
    {
      src: "/images/trango-towers/002.jpg",
      alt: "Black-and-white photograph of the Trango Towers in clouds"
    },
    {
      src: "/images/trango-towers/004.jpg",
      alt: "Black-and-white photograph of illuminated Trango Towers rock faces"
    }
  ];

  var image = document.querySelector("[data-slideshow-image]");
  var prev = document.querySelector("[data-slideshow-prev]");
  var next = document.querySelector("[data-slideshow-next]");
  var counter = document.querySelector("[data-slideshow-counter]");

  if (!image || !prev || !next || !counter) {
    return;
  }

  var index = 0;

  function render() {
    image.src = images[index].src;
    image.alt = images[index].alt;
    counter.textContent = index + 1 + " of " + images.length;
  }

  prev.addEventListener("click", function () {
    index = (index + images.length - 1) % images.length;
    render();
  });

  next.addEventListener("click", function () {
    index = (index + 1) % images.length;
    render();
  });
})();
