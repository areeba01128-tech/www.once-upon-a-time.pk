
/* ==========================================
   ONCE UPON A TIME
   Interactive Shopping Website
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  // CATEGORY DATA
  const categories = [
    {
      id: "household",
      name: "Household & Kitchen",
      eyebrow: "Everyday Essentials",
      img: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800"
    },
    {
      id: "beauty",
      name: "Makeup & Beauty",
      eyebrow: "Beauty Collection",
      img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800"
    },
    {
      id: "jewellery",
      name: "Jewellery & Accessories",
      eyebrow: "Little Details",
      img: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800"
    },
    {
      id: "cleaning",
      name: "Cleaning Items",
      eyebrow: "Clean & Fresh",
      img: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=800"
    },
    {
      id: "gifts",
      name: "Gifts & Decor",
      eyebrow: "Beautiful Moments",
      img: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=800"
    },
    {
      id: "snacks",
      name: "Snacks & Candies",
      eyebrow: "Sweet Treats",
      img: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=800"
    }
  ];

  // PRODUCT DATA
  const products = [

    // HOUSEHOLD
    {
      id: 1, name: "Elegant Kitchen Set",
      category: "household", price: 850,
      image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600",
      description: "Beautiful everyday kitchen essentials."
    },
    {
      id: 2, name: "Ceramic Coffee Mug",
      category: "household", price: 450,
      image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600",
      description: "Stylish mugs for your favourite drinks."
    },
    {
      id: 3, name: "Modern Tableware",
      category: "household", price: 1200,
      image: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=600",
      description: "Beautiful dining and serving essentials."
    },

    // BEAUTY
    {
      id: 4, name: "Makeup Collection",
      category: "beauty", price: 950,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
      description: "Everyday makeup essentials."
    },
    {
      id: 5, name: "Lipstick Collection",
      category: "beauty", price: 500,
      image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600",
      description: "Beautiful shades for every occasion."
    },
    {
      id: 6, name: "Beauty Accessories",
      category: "beauty", price: 350,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600",
      description: "Beauty tools and accessories."
    },

    // JEWELLERY
    {
      id: 7, name: "Elegant Earrings",
      category: "jewellery", price: 450,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
      description: "Elegant earrings for your collection."
    },
    {
      id: 8, name: "Fashion Rings",
      category: "jewellery", price: 350,
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600",
      description: "Beautiful fashion rings."
    },
    {
      id: 9, name: "Necklace Collection",
      category: "jewellery", price: 750,
      image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600",
      description: "Stylish necklaces and accessories."
    },

    // CLEANING
    {
      id: 10, name: "Cleaning Essentials",
      category: "cleaning", price: 500,
      image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600",
      description: "Useful household cleaning products."
    },
    {
      id: 11, name: "Cleaning Brushes",
      category: "cleaning", price: 250,
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600",
      description: "Practical cleaning accessories."
    },
    {
      id: 12, name: "Home Cleaning Tools",
      category: "cleaning", price: 400,
      image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=600",
      description: "Daily cleaning essentials."
    },

    // GIFTS AND DECOR
    {
      id: 13, name: "Beautiful Gift Box",
      category: "gifts", price: 650,
      image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600",
      description: "Thoughtful gifts for special moments."
    },
    {
      id: 14, name: "Decorative Flowers",
      category: "gifts", price: 550,
      image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600",
      description: "Beautiful decorative pieces."
    },
    {
      id: 15, name: "Home Decor",
      category: "gifts", price: 900,
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600",
      description: "Little details to beautify your home."
    },

    // SNACKS AND CANDIES
    {
      id: 16, name: "Chocolate Collection",
      category: "snacks", price: 350,
      image: "https://images.unsplash.com/photo-1548907040-4d42f2a7e9b5?w=600",
      description: "Delicious chocolate treats."
    },
    {
      id: 17, name: "Sweet Candies",
      category: "snacks", price: 200,
      image: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=600",
      description: "Colourful sweet treats."
    },
    {
      id: 18, name: "Snack Collection",
      category: "snacks", price: 450,
      image: "https://images.unsplash.com/photo-1621939514649-280e2aa7c3c5?w=600",
      description: "Tasty snacks for every occasion."
    }
  ];

  // ELEMENTS
  const categoryGrid = document.getElementById("categoryGrid");
  const productGrid = document.getElementById("productGrid");

  let activeCategory = "all";
  let cart = [];
  let wishlist = [];

  // IMAGE FALLBACK
  function imageFallback(img) {
    img.onerror = () => {
      img.onerror = null;
      img.src = "https://placehold.co/600x450/f3e8e8/681526?text=Once+Upon+a+Time";
    };
  }

  // NOTIFICATION
  function showToast(message) {
    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  }

  // DISPLAY CATEGORIES
  function renderCategories() {
    if (!categoryGrid) return;

    categoryGrid.innerHTML = categories.map((category, index) => `
      <article class="category-card reveal"
        data-category="${category.id}"
        style="animation-delay:${index * 100}ms">

        <div class="category-image">
          <img src="${category.img}"
            alt="${category.name}"
            loading="lazy"
            onerror="this.src='https://placehold.co/600x450/f3e8e8/681526?text=Category'">

          <span class="category-number">0${index + 1}</span>
        </div>

        <div class="category-info">
          <span>${category.eyebrow}</span>
          <h3>${category.name}</h3>
          <button class="explore-category"
            data-category="${category.id}">
            Explore Collection →
          </button>
        </div>

      </article>
    `).join("");
  }

  // DISPLAY PRODUCTS
  function renderProducts() {
    if (!productGrid) return;

    let filtered = products.filter(product => {
      return activeCategory === "all" ||
        product.category === activeCategory;
    });

    const searchInput = document.getElementById("searchInput");
    const search = searchInput
      ? searchInput.value.toLowerCase().trim()
      : "";

    filtered = filtered.filter(product =>
      product.name.toLowerCase().includes(search)
    );

    const sortSelect = document.getElementById("sortSelect");

    if (sortSelect && sortSelect.value === "low") {
      filtered.sort((a, b) => a.price - b.price);
    }

    if (sortSelect && sortSelect.value === "high") {
      filtered.sort((a, b) => b.price - a.price);
    }

    if (!filtered.length) {
      productGrid.innerHTML =
        "<p class='empty-message'>No products found. Try another search.</p>";
      return;
    }

    productGrid.innerHTML = filtered.map(product => `
      <article class="product-card">

        <div class="product-image">
          <img src="${product.image}"
            alt="${product.name}"
            loading="lazy"
            onerror="this.src='https://placehold.co/600x450/f3e8e8/681526?text=Product'">

          <button class="wishlist-btn"
            data-wishlist="${product.id}">
            ${wishlist.includes(product.id) ? "♥" : "♡"}
          </button>

        </div>

        <div class="product-info">
          <span>${product.category}</span>
          <h3>${product.name}</h3>

          <div class="product-bottom">
            <strong>Rs. ${product.price.toLocaleString()}</strong>

            <button class="add-cart"
              data-add="${product.id}">
              Add to Cart +
            </button>
          </div>

          <button class="quick-view"
            data-view="${product.id}">
            Quick View
          </button>
        </div>

      </article>
    `).join("");

    const summary = document.getElementById("resultSummary");

    if (summary) {
      summary.textContent = `${filtered.length} products available`;
    }
  }

  // CATEGORY FILTER
  document.addEventListener("click", event => {

    const categoryButton = event.target.closest(
      "[data-category]"
    );

    if (categoryButton) {
      activeCategory = categoryButton.dataset.category;

      renderProducts();

      const filterPills = document.getElementById("filterPills");

      if (filterPills) {
        filterPills.querySelectorAll("[data-filter]")
          .forEach(button => {
            button.classList.toggle(
              "active",
              button.dataset.filter === activeCategory
            );
          });
      }

      document.getElementById("products")?.scrollIntoView({
        behavior: "smooth"
      });
    }

    // ADD TO CART
    const addButton = event.target.closest("[data-add]");

    if (addButton) {
      addToCart(Number(addButton.dataset.add));
    }

    // WISHLIST
    const wishButton = event.target.closest("[data-wishlist]");

    if (wishButton) {
      const id = Number(wishButton.dataset.wishlist);

      if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
        showToast("Removed from wishlist");
      } else {
        wishlist.push(id);
        showToast("Added to wishlist ♥");
      }

      renderProducts();
    }

    // QUICK VIEW
    const viewButton = event.target.closest("[data-view]");

    if (viewButton) {
      openQuickView(Number(viewButton.dataset.view));
    }
  });

  // FILTER PILLS
  document.getElementById("filterPills")
    ?.addEventListener("click", event => {

      const button = event.target.closest("[data-filter]");

      if (!button) return;

      activeCategory = button.dataset.filter;

      document.querySelectorAll("[data-filter]")
        .forEach(item => {
          item.classList.toggle(
            "active",
            item.dataset.filter === activeCategory
          );
        });

      renderProducts();
    });

  // SEARCH
  document.getElementById("searchInput")
    ?.addEventListener("input", renderProducts);

  // SORT
  document.getElementById("sortSelect")
    ?.addEventListener("change", renderProducts);

  // CART FUNCTIONS
  function addToCart(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showToast(`${product.name} added to cart!`);
  }

  function updateCart() {
    const count = cart.reduce(
      (total, item) => total + item.quantity, 0
    );

    const cartCount = document.getElementById("cartCount");

    if (cartCount) cartCount.textContent = count;

    const cartItems = document.getElementById("cartItems");

    if (cartItems) {
      cartItems.innerHTML = cart.length
        ? cart.map(item => `
          <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div>
              <h4>${item.name}</h4>
              <p>Rs. ${item.price}</p>

              <button data-minus="${item.id}">−</button>
              ${item.quantity}
              <button data-plus="${item.id}">+</button>

              <button data-remove="${item.id}">Remove</button>
            </div>
          </div>
        `).join("")
        : "<p>Your cart is currently empty.</p>";
    }

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity, 0
    );

    const cartTotal = document.getElementById("cartTotal");

    if (cartTotal) {
      cartTotal.textContent = `Rs. ${total.toLocaleString()}`;
    }
  }

  document.addEventListener("click", event => {

    const plus = event.target.closest("[data-plus]");
    const minus = event.target.closest("[data-minus]");
    const remove = event.target.closest("[data-remove]");

    if (plus) {
      const item = cart.find(
        p => p.id === Number(plus.dataset.plus)
      );
      if (item) item.quantity++;
      updateCart();
    }

    if (minus) {
      const item = cart.find(
        p => p.id === Number(minus.dataset.minus)
      );

      if (item) item.quantity--;

      cart = cart.filter(item => item.quantity > 0);
      updateCart();
    }

    if (remove) {
      cart = cart.filter(
        p => p.id !== Number(remove.dataset.remove)
      );
      updateCart();
    }
  });

  // CART DRAWER
  document.getElementById("cartOpen")
    ?.addEventListener("click", () => {
      document.getElementById("cartDrawer")
        ?.classList.add("active");
      document.getElementById("overlay")
        ?.classList.add("active");
    });

  function closeCart() {
    document.getElementById("cartDrawer")
      ?.classList.remove("active");
    document.getElementById("overlay")
      ?.classList.remove("active");
  }

  document.getElementById("overlay")
    ?.addEventListener("click", closeCart);

  // CHECKOUT
  document.getElementById("checkoutBtn")
    ?.addEventListener("click", () => {

      if (!cart.length) {
        showToast("Your cart is empty!");
        return;
      }

      const order = cart.map(item =>
        `${item.name} x ${item.quantity} = Rs. ${item.price * item.quantity}`
      ).join("\n");

      const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
      );

      const message =
        `Hello Once Upon a Time!\n\nMy order:\n${order}\n\nTotal: Rs. ${total}`;

      showToast("Your order details are ready!");

      window.open(
        `https://wa.me/?text=${encodeURIComponent(message)}`,
        "_blank"
      );
    });

  // QUICK VIEW
  function openQuickView(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const modal = document.getElementById("quickModal");
    const content = document.getElementById("modalContent");

    if (!modal || !content) return;

    content.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h2>${product.name}</h2>
      <p>${product.description}</p>
      <h3>Rs. ${product.price.toLocaleString()}</h3>
      <button data-add="${product.id}">Add to Cart</button>
    `;

    modal.classList.add("active");
  }

  // SEARCH PANEL
  document.getElementById("searchToggle")
    ?.addEventListener("click", () => {
      document.getElementById("searchBar")
        ?.classList.toggle("active");
    });

  document.getElementById("searchClose")
    ?.addEventListener("click", () => {
      document.getElementById("searchBar")
        ?.classList.remove("active");
    });

  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  menuToggle?.addEventListener("click", () => {
    mainNav?.classList.toggle("active");
    menuToggle.classList.toggle("active");
  });

  // BACK TO TOP
  document.getElementById("backTop")
    ?.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });

  // SCROLL ANIMATIONS
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal")
    .forEach(element => observer.observe(element));

  // FOOTER YEAR
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

// MAKEUP & BEAUTY

{
  id: 4,
  name: "Luxury Lipstick",
  category: "beauty",
  price: 500,
  image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&auto=format&fit=crop",
  description: "Beautiful lipstick shades for every occasion."
},

{
  id: 5,
  name: "Eyeshadow Palette",
  category: "beauty",
  price: 850,
  image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&auto=format&fit=crop",
  description: "A gorgeous collection of eyeshadow shades."
},

{
  id: 6,
  name: "Beauty Blender",
  category: "beauty",
  price: 250,
  image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&auto=format&fit=crop",
  description: "Soft makeup blending accessories."
},

{
  id: 19,
  name: "Volume Mascara",
  category: "beauty",
  price: 450,
  image: "https://images.unsplash.com/photo-1631214540553-ff044a2ffb2e?w=600&auto=format&fit=crop",
  description: "An essential beauty product for your makeup collection."
},

  // INITIAL DISPLAY
  renderCategories();
  renderProducts();
  updateCart();

});
