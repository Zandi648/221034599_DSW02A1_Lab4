// buttons
const compareBtn = document.getElementById("compare-btn");
const clearBtn = document.getElementById("clear-btn");

// compare buttons
compareBtn.addEventListener("click", function () {
  // Get text from text areas
  let expectedText = document.getElementById("expected").value;
  let actualText = document.getElementById("actual").value;
  let resultList = document.getElementById("differences");

  // Clear previous results
  resultList.innerHTML = "";
  resultList.className = "";

  // Check if both are empty
  if (expectedText === "" && actualText === "") {
    alert("Please enter text in both areas");
    return;
  }

  // Split text into lines
  let expectedLines = expectedText.split("\n");
  let actualLines = actualText.split("\n");

  let hasDifference = false;

  // Check if number of lines differ
  if (expectedLines.length !== actualLines.length) {
    let li = document.createElement("li");
    li.textContent =
      "Number of lines differ. Expected: " +
      expectedLines.length +
      " Actual: " +
      actualLines.length;
    resultList.appendChild(li);

    hasDifference = true;
  }

  // Compare line by line (only using expectedLines length)
  for (let i = 0; i < expectedLines.length; i++) {
    if (expectedLines[i] !== actualLines[i]) {
      let li = document.createElement("li");

      li.textContent =
        "Line " +
        (i + 1) +
        " differs: Expected: " +
        expectedLines[i] +
        " Actual: " +
        actualLines[i];

      resultList.appendChild(li);

      hasDifference = true;
    }
  }

  // If differences found
  if (hasDifference === true) {
    resultList.classList.add("change");

    let li = document.createElement("li");
    li.textContent = "Texts are different";

    resultList.appendChild(li);
  } else {
    // If no differences
    resultList.classList.add("nochange");

    let li = document.createElement("li");
    li.textContent = "No differences found";

    resultList.appendChild(li);
  }
});

// Clear Button
clearBtn.addEventListener("click", function () {
  // Clear text areas
  document.getElementById("expected").value = "";
  document.getElementById("actual").value = "";

  // Clear results
  let resultList = document.getElementById("differences");
  resultList.innerHTML = "";
  resultList.className = "";
});
