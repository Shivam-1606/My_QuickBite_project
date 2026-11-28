console.log("Welcome to QuickBite!");

const oderButton = document.querySelector(".order-btn");

oderButton.addEventListener("click", () => {
  alert("Welcome to QuickBite! Your food journey starts here.");
});

const foods = [
  {
    name: "Classic Burger",
    price: 149,
    image: "assets/Burger-img-using-css.jpg"
  },

  {
    name: "Momos",
    price: 59,
    image: "assets/Momos-img-using-css.png"
  },

  {
    name: "French Burger",
    price: 99,
    image: "assets/french-fries.avif"
  },

  {
    name: "Chiken Burger",
    price: 179,
    image: "assets/chiken-burger.jpg"
  },

  {
   name: "Cold-Coffee",
   price: 89,
   image: "assets/ice-coffee.jpg"
  },
];

// Selected Food Container


// Selected Food Container
const foodContainer = document.querySelector("#foodContainer");

// Cart Data
let cart = [];

const cartCount = document.querySelector("#cartCount");
const cartItems = document.querySelector("#cartItems");
const cartTotal = document.querySelector("#cartTotal");

// Generate Food Cards
function renderFoods() {
  foodContainer.innerHTML = "";

  foods.forEach((food, index) => {

    const cartItem = cart.find(item => item.name === food.name);
    const quantity = cartItem ? cartItem.quantity : 0;

    foodContainer.innerHTML += `
      <div class="food-card">

        <img src="${food.image}" alt="${food.name}">

        <h3>${food.name}</h3>
        <p>₹${food.price}</p>

        <div class="quantity-control">

          ${
            quantity === 0
            ? `<button class="add-btn" data-action="add"
                data-index="${index}">Add to Cart</button>`

            : `
              <button data-action="minus"
                data-index="${index}">−</button>

              <span>${quantity}</span>

              <button data-action="plus"
                data-index="${index}">+</button>
            `
          }

        </div>

      </div>
    `;
  });
}

// Add / Increase / Decrease Quantity
foodContainer.addEventListener("click", (e) => {

  const button = e.target.closest("button[data-action]");

  if (!button) return;

  const index = Number(button.dataset.index);
  const food = foods[index];

  let item = cart.find(item => item.name === food.name);

  if (button.dataset.action === "add") {

    cart.push({
      ...food,
      quantity: 1
    });

  } 
  else if (button.dataset.action === "plus") {

    item.quantity++;

  } 
  else if (button.dataset.action === "minus") {

    item.quantity--;

    if (item.quantity === 0) {
      cart = cart.filter(i => i.name !== food.name);
    }

  }

  renderFoods();
  update();
});

// Update Cart
function update() {

  // Total quantity of all items
  cartCount.textContent = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  cartItems.innerHTML = "";

  let total = 0;

  if (cart.length === 0) {

    cartItems.innerHTML = "<p>Your Cart is empty</p>";

  }

  cart.forEach((item) => {

    total += item.price * item.quantity;

    cartItems.innerHTML += `
      <div class="cart-item">

        <img src="${item.image}" alt="${item.name}">

        <div>
          <h4>${item.name}</h4>
          <p>₹${item.price} × ${item.quantity}</p>
        </div>

      </div>
    `;

  });

  cartTotal.textContent = total;
}

// Initial Render
renderFoods();
update();


// Cart Functionality

const cartModel = document.querySelector("#cartModel");
const cartBtn = document.querySelector("#cartBtn");
const cartClose = document.querySelector("#cartClose");

// open cart

cartBtn.addEventListener("click", () => {
  cartModel.classList.add("active");
});

cartClose.addEventListener("click", () => {
  cartModel.classList.remove("active");
});