// Section : Footer (White Period Mark on Hover)

var periodContainer = document.querySelectorAll(".period-container");
var footerMenubar = document.querySelectorAll(".footer-menubar a");

periodContainer.forEach(container => container.style.visibility = "hidden");

footerMenubar.forEach((link,index) => {
    link.addEventListener("mouseenter", function() {
        periodContainer[index].style.visibility = "visible"
    });

    link.addEventListener("mouseleave", function() {
        periodContainer[index].style.visibility = "hidden"
    });
})

// Section : Hero-Section (Image slider, indicator and Automatic Image slider)

document.addEventListener("DOMContentLoaded", function(){
    var heroImage = document.querySelector(".hero-images");
    var images = [
        "./Images/Hero-img-1.png",
        "./Images/Hero-img-2.png",
        "./Images/Hero-img-3.png",
        "./Images/Hero-img-4.png"
    ];
    var inds1 = document.querySelectorAll(".hero-ctrl-box .orange-box");
    var inds2 = document.querySelectorAll(".hero-ctrl-box .white-box");

    var currentIndex = 0;

    heroImage.src = images[currentIndex];
    inds1[currentIndex].style.backgroundColor = "rgb(243, 118, 16)";
    inds2[currentIndex].style.visibility = "hidden";

    function heroSlider(){
        // Change image
        currentIndex = (currentIndex + 1) % images.length;
        heroImage.src = images[currentIndex];

        inds1.forEach(ind => {
            ind.style.backgroundColor = "silver";
        })

        inds2.forEach(ind => {
            ind.style.visibility = "visible";
        })

        inds1[currentIndex].style.backgroundColor = "rgb(243, 118, 16)";
        inds2[currentIndex].style.visibility = "hidden";
    }

    setInterval(heroSlider, 5000);
});

document.querySelectorAll(".menubar > li > a");






// Hero Section Slider

document.addEventListener("DOMContentLoaded", function () {
    var heroImage = document.querySelector(".hero-images");
    var images = [
        "./Images/Hero-img-1.png",
        "./Images/Hero-img-2.png",
        "./Images/Hero-img-3.png",
        "./Images/Hero-img-4.png"
    ];
    var inds1 = document.querySelectorAll(".hero-ctrl-box .orange-box");
    var inds2 = document.querySelectorAll(".hero-ctrl-box .white-box");

    var currentIndex = 0;

    // Function to update the active image + indicators
    function updateSlide(index) {
        heroImage.src = images[index];

        inds1.forEach(ind => ind.style.backgroundColor = "silver");
        inds2.forEach(ind => ind.style.visibility = "visible");

        inds1[index].style.backgroundColor = "rgb(243, 118, 16)";
        inds2[index].style.visibility = "hidden";
    }

    // Initialize first slide
    updateSlide(currentIndex);

    // Auto slide every 5 seconds
    setInterval(function () {
        currentIndex = (currentIndex + 1) % images.length;
        updateSlide(currentIndex);
    }, 5000);

    // NEXT button click
    document.querySelector(".next").addEventListener("click", function () {
        currentIndex = (currentIndex + 1) % images.length;
        updateSlide(currentIndex);
    });

    // PREVIOUS button click
    document.querySelector(".previous").addEventListener("click", function () {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateSlide(currentIndex);
    });
});

// Hero Section Bottom Indicator

document.addEventListener("DOMContentLoaded", function () {
  const heroImage = document.querySelector(".hero-images");
  const images = [
    "./Images/Hero-img-1.png",
    "./Images/Hero-img-2.png",
    "./Images/Hero-img-3.png",
    "./Images/Hero-img-4.png"
  ];

  const ctrlBoxes = Array.from(document.querySelectorAll(".hero-ctrl-box")); // clickable parent boxes
  const orangeBoxes = Array.from(document.querySelectorAll(".hero-ctrl-box .orange-box"));
  const whiteBoxes = Array.from(document.querySelectorAll(".hero-ctrl-box .white-box"));
  const nextBtn = document.querySelector(".next");
  const prevBtn = document.querySelector(".previous");

  if (!heroImage || images.length === 0 || ctrlBoxes.length === 0) {
    console.error("Hero slider: missing elements. Check selectors and HTML structure.");
    return;
  }

  let currentIndex = 0;
  let slideInterval = null;
  const AUTOPLAY_MS = 5000;

  function updateIndicators(index) {
    // reset
    orangeBoxes.forEach(ob => ob.style.backgroundColor = "silver");
    whiteBoxes.forEach(wb => wb.style.visibility = "visible");

    // set active
    if (orangeBoxes[index]) orangeBoxes[index].style.backgroundColor = "rgb(243, 118, 16)";
    if (whiteBoxes[index]) whiteBoxes[index].style.visibility = "hidden";
  }

  function updateSlide(index) {
    // ensure index is valid and normalized
    index = (index + images.length) % images.length;
    currentIndex = index;

    // update image src
    heroImage.src = images[currentIndex];

    // update indicators
    updateIndicators(currentIndex);
  }

  function startAutoplay() {
    stopAutoplay();
    slideInterval = setInterval(() => {
      updateSlide(currentIndex + 1);
    }, AUTOPLAY_MS);
  }

  function stopAutoplay() {
    if (slideInterval) {
      clearInterval(slideInterval);
      slideInterval = null;
    }
  }

  // initialize
  updateSlide(0);
  startAutoplay();

  // arrow buttons
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      stopAutoplay();
      updateSlide(currentIndex + 1);
      startAutoplay();
    });
  }
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      stopAutoplay();
      updateSlide(currentIndex - 1);
      startAutoplay();
    });
  }

  // make each control box clickable (delegation by box index)
  ctrlBoxes.forEach((box, idx) => {
    box.style.cursor = "pointer"; // visual hint
    box.addEventListener("click", (e) => {
      // Prevent accidental event from children bubbling twice (optional)
      e.stopPropagation();

      stopAutoplay();
      updateSlide(idx);
      startAutoplay();
    });
  });

  // --- optional: keyboard accessibility (left/right arrows)
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      stopAutoplay();
      updateSlide(currentIndex + 1);
      startAutoplay();
    } else if (e.key === "ArrowLeft") {
      stopAutoplay();
      updateSlide(currentIndex - 1);
      startAutoplay();
    }
  });
});


function startAutoplay() {
  stopAutoplay(); // clear old interval
  slideInterval = setInterval(() => {
    updateSlide(currentIndex + 1); // always go to the next of current
  }, AUTOPLAY_MS);
}





// document.addEventListener("DOMContentLoaded", function () {
//     var heroImage = document.querySelector(".hero-images");
//     var images = [
//         "./Images/Hero-img-1.png",
//         "./Images/Hero-img-2.png",
//         "./Images/Hero-img-3.png",
//         "./Images/Hero-img-4.png"
//     ];

//     var currentIndex = 0;
//     var indicators = document.querySelectorAll(".hero-ctrl-box .orange-box");
//     var indicators2 = document.querySelectorAll(".hero-ctrl-box .white-box");
//     var nextBtn = document.querySelector(".next"); // Next button
//     var prevBtn = document.querySelector(".previous"); // Previous button

//     function updateSlider() {
//         // Change image instantly
//         heroImage.src = images[currentIndex];

//         // Reset all indicators
//         indicators.forEach(indicator => {
//             indicator.style.backgroundColor = "silver";
//         });

//         indicators2.forEach(indicator => {
//             indicator.style.visibility = "visible";
//         });

//         // Highlight active indicator
//         indicators[currentIndex].style.backgroundColor = "rgb(243, 118, 16)";
//         indicators2[currentIndex].style.visibility = "hidden";
//     }

//     function nextImage() {
//         currentIndex = (currentIndex + 1) % images.length;
//         updateSlider();
//     }

//     function prevImage() {
//         currentIndex = (currentIndex - 1 + images.length) % images.length; // Loop backward
//         updateSlider();
//     }

//     // Auto slide every 5 seconds
//     var sliderInterval = setInterval(nextImage, 5000);

//     // Add event listeners for Next and Previous buttons
//     nextBtn.addEventListener("click", function () {
//         clearInterval(sliderInterval); // Stop auto-slide when user interacts
//         nextImage();
//         sliderInterval = setInterval(nextImage, 5000); // Restart auto-slide
//     });

//     prevBtn.addEventListener("click", function () {
//         clearInterval(sliderInterval); // Stop auto-slide when user interacts
//         prevImage();
//         sliderInterval = setInterval(nextImage, 5000); // Restart auto-slide
//     });

//     updateSlider(); // Initialize first image on page load
// });