console.log("Swiggy home page UI Clone Loaded");
function scrollToRestaurants() {
  document.querySelector(".restaurants").scrollIntoView({
    behavior: "smooth"
  });
}
function filterRestaurants(query) {
  const cards = document.querySelectorAll(".card");
  query = query.toLowerCase();

  cards.forEach(card => {
    const name = card.querySelector("h3").innerText.toLowerCase();
    card.style.display = name.includes(query) ? "block" : "none";
  });
}
