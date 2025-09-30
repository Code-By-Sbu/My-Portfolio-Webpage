let slideIndex = []; // Initialize as an empty array
let allSlideshowContainers; // To store all slideshow elements

// Function to initialize all slideshows on the page
function initializeSlideshows() {
    allSlideshowContainers = document.querySelectorAll('.project-card .slideshow-container');
    slideIndex = Array(allSlideshowContainers.length).fill(1); // Fill slideIndex with 1 for each slideshow

    for (let i = 0; i < allSlideshowContainers.length; i++) {
        showSlides(1, i); // Initialize each slideshow to its first slide
    }
}

function plusSlides(n, no) {
  showSlides(slideIndex[no] += n, no);
}

function currentSlide(n, no) {
  showSlides(slideIndex[no] = n, no);
}

function showSlides(n, no) {
  let i;
  if (!allSlideshowContainers[no]) return; // Exit if the slideshow doesn't exist

  let x = allSlideshowContainers[no].getElementsByClassName("mySlides");
  // Find the dots relative to the current project-card
  // The dots are inside a div that is a sibling of the slideshow-container,
  // both are children of the project-card.
  let dotsContainer = allSlideshowContainers[no].parentNode.querySelector('.project-card > div:nth-of-type(3)');
  let dots = dotsContainer ? dotsContainer.querySelectorAll('.dot') : [];


  if (n > x.length) {slideIndex[no] = 1}
  if (n < 1) {slideIndex[no] = x.length}
  for (i = 0; i < x.length; i++) {
    x[i].style.display = "none"; // Hide slides
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  x[slideIndex[no]-1].style.display = "block"; // Show the active slide
  if (dots.length > 0) {
    dots[slideIndex[no]-1].className += " active";
  }
}