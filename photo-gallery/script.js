// Get the elements we need
var tiles = document.querySelectorAll(".tile");
var lightbox = document.getElementById("lightbox");
var bigTile = document.getElementById("bigTile");
var closeBtn = document.getElementById("close");

// Open the lightbox with the same name and colour as the clicked tile
function openLightbox(tile) {
  bigTile.textContent = tile.textContent;          // same name
  bigTile.style.background = tile.style.background; // same gradient
  lightbox.classList.remove("hidden");              // show the lightbox
}

// Close the lightbox
function closeLightbox() {
  lightbox.classList.add("hidden");
}

// Loop through all tiles and add a click event to each one
for (var i = 0; i < tiles.length; i++) {
  tiles[i].addEventListener("click", function () {
    openLightbox(this);
  });
}

// 1. Clicking the x symbol closes the lightbox
closeBtn.addEventListener("click", closeLightbox);

// 2. Clicking the dark area (but not the big tile) closes the lightbox
lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

// 3. Pressing the Escape key closes the lightbox
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeLightbox();
  }
});
