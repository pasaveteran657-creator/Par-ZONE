const tg = window.Telegram.WebApp;
tg.expand();

let cart = [];
const productsDiv = document.getElementById("products");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const total = document.getElementById("total");
const ageGate = document.getElementById("ageGate");
const mainHeader = document.getElementById("mainHeader");

function acceptAge() {
  ageGate.style.display = "none";
  mainHeader.style.display = "block";
  productsDiv.style.display = "grid";
}

productsDiv.style.display = "none";
mainHeader.style.display = "none";

products.forEach((p,i)=>{
  productsDiv.innerHTML += `
    <div class="card">
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.price} ₽</p>
      <button onclick="addToCart(${i})">Добавить</button>
    </div>
  `;
});

function addToCart(i) {
  cart.push(products[i]);
  cartCount.innerText = cart.length;
  tg.HapticFeedback.impactOccurred("light");
}

function openCart() {
  document.getElementById("cartModal").style.display="block";
  renderCart();
}

function closeCart() {document.getElementById("cartModal").style.display="none";}

function renderCart() {
  cartItems.innerHTML="";
  let sum=0;
  cart.forEach(item=>{
    cartItems.innerHTML+=`<p>${item.name} — ${item.price} ₽</p>`;
    sum+=item.price;
  });
  total.innerText="Итого: "+sum+" ₽";
}

function sendOrder() {
  if(!cart.length) return;
  let text="🛒 Новый заказ:\n\n";
  cart.forEach(i=>text+=`${i.name} — ${i.price} ₽\n`);
  tg.sendData(text);
  tg.showAlert("Заказ отправлен");
  cart=[];
  cartCount.innerText=0;
  closeCart();
}