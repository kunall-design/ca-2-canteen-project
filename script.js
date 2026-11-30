
    const foods = [
      {
        id: "masala-dosa",
        name: "Masala Dosa",
        price: 65,
        tag: "South Indian",
        description: "Golden, crisp dosa with potato masala & chutney.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "veg-sandwich",
        name: "Grilled Veg Sandwich",
        price: 55,
        tag: "Quick bite",
        description: "Toasted bread, garden vegetables & mint spread.",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "paneer-roll",
        name: "Paneer Kathi Roll",
        price: 75,
        tag: "Student pick",
        description: "Spiced paneer wrapped with crunchy onions.",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "veg-biryani",
        name: "Veg Biryani",
        price: 90,
        tag: "Hearty",
        description: "Fragrant basmati rice, vegetables & warming spices.",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "samosa",
        name: "Samosa (2 pcs)",
        price: 30,
        tag: "Tea-time",
        description: "Flaky pastry filled with spiced potato and peas.",
        image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "cold-coffee",
        name: "Cold Coffee",
        price: 45,
        tag: "Chilled",
        description: "Creamy, chilled coffee to power your next class.",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85"
      }
    ];

    const cart = new Map();
    const menu = document.getElementById("menu");

    function formatPrice(amount) {
      return `₹${amount}`;
    }

    function displayMenu() {
      menu.innerHTML = foods.map(food => `
        <article class="food-card">
          <div class="food-img">
            <img src="${food.image}" alt="${food.name}" loading="lazy">
            <span class="tag">${food.tag}</span>
          </div>
          <div class="food-info">
            <div class="food-title">
              <h3>${food.name}</h3>
              <span class="price">${formatPrice(food.price)}</span>
            </div>
            <p class="description">${food.description}</p>
            <button
              class="add-btn"
              type="button"
              data-add="${food.id}"
              aria-label="Add ${food.name} to cart">
              + Add to tray
            </button>
          </div>
        </article>
      `).join("");
    }

    function renderCart() {
      const cartItems = document.getElementById("cart-items");
      const entries = [...cart.entries()];

      const itemCount = entries.reduce(
        (total, [, quantity]) => total + quantity,
        0
      );

      const billTotal = entries.reduce((total, [id, quantity]) => {
        const food = foods.find(item => item.id === id);
        return total + food.price * quantity;
      }, 0);

      document.getElementById("cart-count").textContent = itemCount;
      document.getElementById("subtotal").textContent = formatPrice(billTotal);
      document.getElementById("total").textContent = formatPrice(billTotal);

      if (entries.length === 0) {
        cartItems.innerHTML = `
          <div class="empty">
            <div class="empty-icon" aria-hidden="true">🍽️</div>
            <strong>Your tray is waiting</strong>
            <p>Add something tasty from the menu<br>and it will show up here.</p>
          </div>
        `;
        return;
      }

      cartItems.innerHTML = entries.map(([id, quantity]) => {
        const food = foods.find(item => item.id === id);

        return `
          <div class="cart-row">
            <div>
              <div class="item-name">${food.name}</div>
              <div class="item-detail">
                ${formatPrice(food.price)} × ${quantity}
              </div>
            </div>
            <div class="item-actions">
              <span class="item-total">
                ${formatPrice(food.price * quantity)}
              </span>
              <button
                class="remove-btn"
                type="button"
                data-remove="${food.id}"
                aria-label="Remove ${food.name} from cart">
                ×
              </button>
            </div>
          </div>
        `;
      }).join("");
    }

    menu.addEventListener("click", event => {
      const button = event.target.closest("[data-add]");
      if (!button) return;

      const food = foods.find(item => item.id === button.dataset.add);
      cart.set(food.id, (cart.get(food.id) || 0) + 1);
      renderCart();
    });

    document.getElementById("cart-items").addEventListener("click", event => {
      const button = event.target.closest("[data-remove]");
      if (!button) return;

      cart.delete(button.dataset.remove);
      renderCart();
    });

    document.getElementById("clear-cart").addEventListener("click", () => {
      cart.clear();
      renderCart();
    });

    displayMenu();
    renderCart();