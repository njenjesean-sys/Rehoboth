document.addEventListener("DOMContentLoaded", () => {

const products = [
  {name:"Shine", img:"https://images.unsplash.com/photo-1585386959984-a4155224a1ad"},
  {name:"Favor", img:"https://images.unsplash.com/photo-1594035910387-fea47794261f"},
  {name:"Grace", img:"https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd"},
  {name:"Selah", img:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"},
  {name:"Dominion", img:"https://images.unsplash.com/photo-1523292562811-8fa7962a78c8"},
  {name:"Eden", img:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539"}
];

const cart = [];
const grid = document.getElementById("productGrid");
const cartList = document.getElementById("cartItems");
const total = document.getElementById("total");
const cartCount = document.getElementById("cartCount");

/* LOAD PRODUCTS */
products.forEach(p => {
  const div = document.createElement("div");
  div.className = "card reveal";
  div.innerHTML = `
    <img src="${p.img}">
    <h3>${p.name}</h3>
    <button>Add to Cart</button>
  `;

  div.querySelector("button").onclick = () => addToCart(p.name);
  grid.appendChild(div);
});

/* CART */
window.addToCart = function(item){
  cart.push(item);
  updateCart();
};

function updateCart(){
  cartList.innerHTML = "";
  cart.forEach(i => {
    const li = document.createElement("li");
    li.textContent = i;
    cartList.appendChild(li);
  });

  total.textContent = "Total: R" + (cart.length * 250);
  cartCount.textContent = cart.length;
}

/* CHECKOUT */
window.checkout = function(){
  if(cart.length === 0){
    alert("Your cart is empty");
    return;
  }
  let message = "Order: " + cart.join(", ");
  window.open("https://wa.me/27624618776?text=" + encodeURIComponent(message));
};

/* QUIZ */
window.recommend = function(){
  let mood = document.getElementById("mood").value;
  let map = {
    "Confident":"Shine",
    "Peaceful":"Selah",
    "Bold":"Dominion",
    "Romantic":"Grace"
  };
  document.getElementById("result").textContent = "Recommended: " + (map[mood] || "");
};

/* SCROLL REVEAL */
window.addEventListener("scroll", () => {
  document.querySelectorAll(".reveal").forEach(el => {
    let top = el.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){
      el.classList.add("active");
    }
  });
});

/* SMOOTH SCROLL */
window.scrollToSection = function(id){
  document.getElementById(id).scrollIntoView({behavior:"smooth"});
};

});