// Wait until page is fully loaded
document.addEventListener("DOMContentLoaded", function () {
  const images = document.querySelectorAll("#pics img"); // all images
  const favourites = document.getElementById("favourites"); // favourites area
  const actionsList = document.getElementById("actions"); // actions list
  const counterDisplay = document.getElementById("counter"); // remaining counter

  let count = 0; // number of images selected
  const totalImages = images.length; // total images
  const originalOrder = Array.from(images); // store original positions

  // Initialize counter
  updateCounter();

  // Update remaining images counter
  function updateCounter() {
    const remaining = totalImages - count;
    counterDisplay.textContent = "Remaining images: " + remaining;
  }

  // Add action log
  function addAction(text) {
    const li = document.createElement("li");
    li.textContent = text;
    actionsList.appendChild(li);
  }

  // Handle image clicks for main images
  images.forEach((img, index) => {
    // Tooltip from alt
    img.title = img.alt;

    img.addEventListener("click", function () {
      // Prevent duplicate clicks
      if (img.classList.contains("selected")) return;

      // Highlight image
      img.classList.add("selected");

      // Move image to favourites
      favourites.appendChild(img);

      // Update count
      count++;

      // Add action log
      addAction(`Moved ${img.src} to favorites`);

      // Show selection confirmation
      alert(`Image ${index + 1} selected as favorite number ${count}`);

      // Update counter
      updateCounter();

      // Final message
      if (count === totalImages) {
        alert("All images have been selected!");
      }
    });
  });

  // Allow reverting images from favourites
  favourites.addEventListener("click", function (event) {
    if (event.target.tagName !== "IMG") return;

    const img = event.target;

    // Remove selection styling
    img.classList.remove("selected");
    img.style.border = "none";

    // Place image back in original order
    const index = originalOrder.indexOf(img);
    const picsDiv = document.getElementById("pics");

    if (index >= 0 && index < picsDiv.children.length) {
      picsDiv.insertBefore(img, picsDiv.children[index]);
    } else {
      picsDiv.appendChild(img);
    }

    // Update count
    count--;

    // Add revert action
    addAction(`Reverted ${img.src} back to the main list`);

    // Update counter
    updateCounter();
  });
});
