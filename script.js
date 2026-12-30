
const products = [
    {id:1,name:"Wireless headphones",category:"Electronics",price:1299,oldPrice:2499,rating:4.5,reviews:128,image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",description:"Comfortable wireless headphones for everyday listening."},
    {id:2,name:"LED study lamp",category:"Home",price:599,oldPrice:999,rating:4.8,reviews:86,image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85",description:"A modern lamp for focused study sessions."},
    {id:3,name:"Laptop backpack",category:"Accessories",price:849,oldPrice:1599,rating:4.4,reviews:94,image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85",description:"A versatile backpack for your laptop and essentials."},
    {id:4,name:"Minimal wristwatch",category:"Fashion",price:1999,oldPrice:3999,rating:4.3,reviews:57,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85",description:"A timeless everyday watch."},
    {id:5,name:"Everyday sneakers",category:"Fashion",price:1149,oldPrice:2199,rating:4.6,reviews:112,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85",description:"Comfortable casual sneakers."},
    {id:6,name:"Programming in C",category:"Books",price:349,oldPrice:499,rating:4.7,reviews:203,image:"https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=700&q=85",description:"A programming reference for beginners."},
    {id:7,name:"Steel water bottle",category:"Home",price:399,oldPrice:650,rating:4.4,reviews:76,image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=85",description:"A reusable everyday water bottle."},
    {id:8,name:"Compact keyboard",category:"Electronics",price:749,oldPrice:1299,rating:4.2,reviews:65,image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=85",description:"A compact keyboard for your desk."},
    {id:9,name:"Classic sunglasses",category:"Accessories",price:599,oldPrice:999,rating:4.1,reviews:48,image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85",description:"Classic sunglasses for everyday use."},
    {id:10,name:"Skincare essentials",category:"Beauty",price:799,oldPrice:1199,rating:4.5,reviews:91,image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85",description:"A simple skincare collection."},
    {id:11,name:"Ceramic coffee mug",category:"Home",price:299,oldPrice:449,rating:4.6,reviews:39,image:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=700&q=85",description:"A ceramic mug for coffee and tea."},
    {id:12,name:"Desk organiser",category:"Home",price:449,oldPrice:699,rating:4.3,reviews:52,image:"https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=700&q=85",description:"Keep your desk neat and organised."}
];

const $ = id => document.getElementById(id);

let activeCategory = "All";
let searchTerm = "";

let cart = JSON.parse(localStorage.getItem("shopnest-cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("shopnest-wishlist") || "[]");

function money(value) {
    return "₹" + value.toLocaleString("en-IN");
}

function discount(product) {
    return Math.round((1 - product.price / product.oldPrice) * 100);
}

function stars(rating) {
    return "★".repeat(Math.round(rating)) +
           "☆".repeat(5 - Math.round(rating));
}

function save() {
    localStorage.setItem("shopnest-cart", JSON.stringify(cart));
    localStorage.setItem("shopnest-wishlist", JSON.stringify(wishlist));
    updateCounts();
}

function updateCounts() {
    $("cartCount").textContent =
        cart.reduce((total, item) => total + item.quantity, 0);

    $("wishCount").textContent = wishlist.length;
}

function toast(message) {
    $("toast").textContent = message;
    $("toast").classList.add("show");

    clearTimeout(toast.timer);

    toast.timer = setTimeout(() => {
        $("toast").classList.remove("show");
    }, 2200);
}

function visibleProducts() {
    let list = products.filter(product =>
        (activeCategory === "All" ||
         product.category === activeCategory) &&
        (product.name.toLowerCase().includes(searchTerm) ||
         product.category.toLowerCase().includes(searchTerm))
    );

    const sort = $("sortSelect").value;

    if (sort === "low") list.sort((a,b) => a.price-b.price);
    if (sort === "high") list.sort((a,b) => b.price-a.price);
    if (sort === "rating") list.sort((a,b) => b.rating-a.rating);
    if (sort === "name") list.sort((a,b) => a.name.localeCompare(b.name));

    return list;
}

function renderProducts() {
    const list = visibleProducts();
    $("productGrid").innerHTML = "";

    $("resultText").textContent = searchTerm
        ? `${list.length} result(s) for "${searchTerm}"`
        : `${list.length} thoughtfully selected products`;

    $("emptyState").classList.toggle("hidden", list.length !== 0);

    list.forEach(product => {
        const wished = wishlist.includes(product.id);

        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="discount-tag">${discount(product)}% OFF</span>
                <button class="wish-toggle ${wished ? "active" : ""}">
                    ${wished ? "♥" : "♡"}
                </button>
            </div>

            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3>${product.name}</h3>

                <div class="rating">
                    ${stars(product.rating)}
                    <span>(${product.reviews})</span>
                </div>

                <div class="price-line">
                    <span class="price">${money(product.price)}</span>
                    <del class="old-price">${money(product.oldPrice)}</del>
                </div>

                <button class="add-btn">ADD TO CART ＋</button>
            </div>
        `;

        card.querySelector(".wish-toggle").onclick =
            () => toggleWishlist(product.id);

        card.querySelector(".add-btn").onclick =
            () => addToCart(product.id);

        card.querySelector(".product-image img").onclick =
            () => showDetails(product.id);

        card.querySelector("h3").onclick =
            () => showDetails(product.id);

        $("productGrid").appendChild(card);
    });
}

function setCategory(category) {
    activeCategory = category;

    document.querySelectorAll(".category-link").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.category === category
        );
    });

    document.querySelectorAll(".filter-chip").forEach(button => {
        button.classList.toggle(
            "selected",
            button.dataset.category === category
        );
    });

    renderProducts();
}

function addToCart(id) {
    const item = cart.find(product => product.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({id, quantity:1});
    }

    save();
    toast("Added to your cart");

    if (!$("sidePanel").classList.contains("hidden")) {
        renderPanel("cart");
    }
}

function toggleWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
        toast("Removed from wishlist");
    } else {
        wishlist.push(id);
        toast("Saved to your wishlist");
    }

    save();
    renderProducts();

    if (!$("sidePanel").classList.contains("hidden") &&
        $("panelTitle").textContent === "Your wishlist") {
        renderPanel("wishlist");
    }
}

function openPanel(type) {
    $("overlay").classList.remove("hidden");
    $("sidePanel").classList.remove("hidden");
    renderPanel(type);
}

function closePanel() {
    $("overlay").classList.add("hidden");
    $("sidePanel").classList.add("hidden");
}

function renderPanel(type) {
    const isCart = type === "cart";

    $("panelTitle").textContent =
        isCart ? "Your cart" : "Your wishlist";

    const items = isCart
        ? cart.map(item => ({
            ...products.find(p => p.id === item.id),
            quantity: item.quantity
        }))
        : wishlist.map(id => products.find(p => p.id === id))
                   .filter(Boolean);

    const content = $("panelContent");
    content.innerHTML = "";

    if (items.length === 0) {
        content.innerHTML = `
            <div class="panel-empty">
                <b>${isCart ? "▢" : "♡"}</b>
                ${isCart
                    ? "Your cart is empty."
                    : "You haven't saved anything yet."}
            </div>`;
        return;
    }

    items.forEach(product => {
        const element = document.createElement("div");
        element.className = "panel-item";

        element.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div>
                <h3>${product.name}</h3>
                <small>${product.category}</small>
                <p>${money(product.price)}</p>

                ${isCart ? `
                    <div class="qty-control">
                        <button>−</button>
                        <span>${product.quantity}</span>
                        <button>+</button>
                    </div>
                ` : `<button class="remove-btn">Remove</button>`}
            </div>

            ${isCart
                ? `<button class="remove-btn">Remove</button>`
                : `<button class="remove-btn">Add to cart</button>`}
        `;

        const buttons = element.querySelectorAll("button");

        if (isCart) {
            buttons[0].onclick = () => changeQty(product.id, -1);
            buttons[1].onclick = () => changeQty(product.id, 1);
            buttons[2].onclick = () => removeCart(product.id);
        } else {
            buttons[0].onclick = () => toggleWishlist(product.id);
            buttons[1].onclick = () => addToCart(product.id);
        }

        content.appendChild(element);
    });

    if (isCart) {
        const total = cart.reduce((sum, item) => {
            return sum +
                products.find(p => p.id === item.id).price *
                item.quantity;
        }, 0);

        content.insertAdjacentHTML("beforeend", `
            <div class="panel-total">
                <span>Subtotal</span>
                <span>${money(total)}</span>
            </div>

            <button class="checkout-btn" id="checkoutBtn">
                Continue to demo checkout →
            </button>
        `);

        $("checkoutBtn").onclick = checkout;
    }
}

function changeQty(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    save();
    renderPanel("cart");
}

function removeCart(id) {
    cart = cart.filter(product => product.id !== id);

    save();
    renderPanel("cart");
    toast("Item removed");
}

function showModal(content) {
    $("modalContent").innerHTML = content;
    $("modalBackdrop").classList.remove("hidden");
}

function closeModal() {
    $("modalBackdrop").classList.add("hidden");
}

function showDetails(id) {
    const product = products.find(item => item.id === id);

    showModal(`
        <div class="detail-layout">
            <img src="${product.image}" alt="${product.name}">

            <div>
                <div class="eyebrow">${product.category}</div>
                <h2 id="modalTitle">${product.name}</h2>

                <div class="rating">
                    ${stars(product.rating)}
                    (${product.reviews} reviews)
                </div>

                <div class="detail-price">
                    ${money(product.price)}
                    <del class="old-price">${money(product.oldPrice)}</del>
                </div>

                <p>${product.description}</p>

                <p><strong>${discount(product)}% off</strong></p>

                <button class="checkout-btn" id="detailAdd">
                    Add to cart
                </button>
            </div>
        </div>
    `);

    $("detailAdd").onclick = () => {
        addToCart(id);
        closeModal();
    };
}

function checkout() {
    if (cart.length === 0) {
        toast("Your cart is empty");
        return;
    }

    const total = cart.reduce((sum, item) => {
        return sum +
            products.find(p => p.id === item.id).price *
            item.quantity;
    }, 0);

    showModal(`
        <div class="form-modal">
            <div class="eyebrow">JUST ONE MORE STEP</div>
            <h2 id="modalTitle">Demo checkout</h2>

            <p>This is a college project preview.
            No real payment or order will be made.</p>

            <form id="checkoutForm">
                <input required placeholder="Full name">
                <input required type="tel" placeholder="Phone number">
                <textarea required rows="3"
                    placeholder="Delivery address"></textarea>

                <p><strong>Order total: ${money(total)}</strong></p>

                <button type="submit">Place demo order</button>
            </form>
        </div>
    `);

    $("checkoutForm").onsubmit = event => {
        event.preventDefault();

        cart = [];
        save();
        closeModal();
        closePanel();

        toast("Demo order placed successfully!");
    };
}

function accountModal() {
    showModal(`
        <div class="form-modal">
            <div class="eyebrow">WELCOME TO SHOPNEST</div>
            <h2 id="modalTitle">Sign in</h2>

            <p>Demo account interface.</p>

            <form id="loginForm">
                <input required type="email"
                    placeholder="Email address">

                <input required type="password" minlength="4"
                    placeholder="Password">

                <button type="submit">Continue</button>
            </form>
        </div>
    `);

    $("loginForm").onsubmit = event => {
        event.preventDefault();
        closeModal();
        toast("Demo sign-in successful");
    };
}

// SEARCH
$("searchForm").addEventListener("submit", event => {
    event.preventDefault();

    searchTerm = $("searchInput").value.trim().toLowerCase();

    renderProducts();
    $("shop").scrollIntoView({behavior:"smooth"});
});

// SORT
$("sortSelect").addEventListener("change", renderProducts);

// CATEGORY FILTER
document.querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
        setCategory(button.dataset.category);
        $("shop").scrollIntoView({behavior:"smooth"});
    });
});

// CLEAR SEARCH
$("clearSearch").onclick = () => {
    $("searchInput").value = "";
    searchTerm = "";
    setCategory("All");
};

// HEADER BUTTONS
$("cartBtn").onclick = () => openPanel("cart");
$("wishlistBtn").onclick = () => openPanel("wishlist");
$("accountBtn").onclick = accountModal;

// CLOSE BUTTONS
$("closePanel").onclick = closePanel;
$("overlay").onclick = closePanel;
$("closeModal").onclick = closeModal;

$("modalBackdrop").addEventListener("click", event => {
    if (event.target === $("modalBackdrop")) {
        closeModal();
    }
});

// NEWSLETTER
$("newsletterForm").onsubmit = event => {
    event.preventDefault();
    toast("Thanks for subscribing! (Demo)");
    event.target.reset();
};

// FOOTER
$("aboutLink").onclick = event => {
    event.preventDefault();
    toast("SHOPNEST is a student e-commerce project.");
};

$("contactLink").onclick = event => {
    event.preventDefault();
    toast("Contact: hello@shopnest.demo");
};

$("returnsLink").onclick = event => {
    event.preventDefault();
    toast("Demo store: no real orders or returns.");
};

// ESCAPE KEY
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closePanel();
        closeModal();
    }
});

// INITIALISE WEBSITE
updateCounts();
renderProducts();