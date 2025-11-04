document.getElementById("colorBtn").addEventListener("click", function() {
  const heading = document.getElementById("heading");

  // Generate a random color
  const randomColor = "#" + Math.floor(Math.random()*16777215).toString(16);
  heading.style.color = randomColor;
});
