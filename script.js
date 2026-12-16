// opens and closes the menu on phones
function toggleMenu() {
  // "toggle" adds the class "open" if it is missing and removes it if it is there
  document.getElementById("menu").classList.toggle("open");
}


// shows the short version of the legend
function showShort() {
  document.getElementById("short-legend").style.display = "block";
  document.getElementById("full-legend").style.display = "none";

  // the button that is switched on gets the class "active"
  document.getElementById("short-button").classList.add("active");
  document.getElementById("full-button").classList.remove("active");
}


// shows the full legend
function showFull() {
  document.getElementById("short-legend").style.display = "none";
  document.getElementById("full-legend").style.display = "block";
  
  // the button that is switched on gets the class "active"
  document.getElementById("full-button").classList.add("active");
  document.getElementById("short-button").classList.remove("active");
}
