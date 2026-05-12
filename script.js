const products = [
    {
        id: 1,
        name: "Rolex Submariner",
        category: "watches",
        type: "male",
        price: 8500.00,
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500",
        desc: "A classic dive watch. Robust and elegantly designed for the modern man."
    },
    {
        id: 2,
        name: "Chanel No. 5",
        category: "perfumes",
        type: "female",
        price: 135.00,
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500",
        desc: "The very essence of femininity. A powdery floral bouquet."
    },
    {
        id: 3,
        name: "Daniel Wellington Classic",
        category: "watches",
        type: "unisex",
        price: 199.00,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        desc: "Minimalist and timeless design suitable for every occasion."
    },
    {
        id: 4,
        name: "Dior Sauvage",
        category: "perfumes",
        type: "male",
        price: 115.00,
        image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=500",
        desc: "A radically fresh composition, dictated by a name that has the ring of a manifesto."
    },
    {
        id: 5,
        name: "Cartier Tank",
        category: "watches",
        type: "female",
        price: 3200.00,
        image: "https://images.unsplash.com/photo-1587836374828-dd4194f41c45?w=500",
        desc: "Clean, crisp lines. A masterpiece of modern watchmaking."
    },
    {
        id: 6,
        name: "Tom Ford Black Orchid",
        category: "perfumes",
        type: "unisex",
        price: 150.00,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500",
        desc: "Luxurious and sensual fragrance of rich, dark accords."
    },
    {
        id: 7,
        name: "Omega Speedmaster",
        category: "watches",
        type: "male",
        price: 5200.00,
        image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=500",
        desc: "The first watch worn on the moon. Legendary chronograph."
    },
    {
        id: 8,
        name: "Gucci Bloom",
        category: "perfumes",
        type: "female",
        price: 105.00,
        image: "https://images.unsplash.com/photo-1595535373192-fc8938bab5c3?w=500",
        desc: "Capturing the spirit of the contemporary, diverse and authentic women of Gucci."
    }
];

// State
let currentCategory = 'all';
let currentType = 'all';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const modalOverlay = document.getElementById('checkoutModal');
const closeModalBtn = document.getElementById('closeModal');
const searchInput = document.getElementById('searchInput');

// Render Products
function renderProducts(productsToRender) {
    productsGrid.innerHTML = '';

    if (productsToRender.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 20px;">No products found matching your criteria.</p>';
        return;
    }

    productsToRender.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';

        card.innerHTML = `
            <span class="product-type">${product.type}</span>
            <div class="product-img-wrapper">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-desc">${product.desc}</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="btn-buy" onclick="openCheckout(${product.id})">Buy Now</button>
            </div>
        `;

        productsGrid.appendChild(card);
    });
}

// Initial Render
renderProducts(products);

// Filter Logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Update active class for siblings
        const parent = e.target.parentElement;
        parent.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');

        // Determine filter type
        if (e.target.dataset.category) {
            currentCategory = e.target.dataset.category;
        }
        if (e.target.dataset.type) {
            currentType = e.target.dataset.type;
        }

        applyFilters();
    });
});

function applyFilters() {
    let filtered = products;

    // Filter by Category
    if (currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category === currentCategory);
    }

    // Filter by Gender/Type
    if (currentType !== 'all') {
        filtered = filtered.filter(p => p.type === currentType);
    }

    // Filter by Search
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm) || p.desc.toLowerCase().includes(searchTerm));
    }

    renderProducts(filtered);
}

searchInput.addEventListener('input', applyFilters);

// Checkout Modal Logic
function openCheckout(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Populate Modal
    document.getElementById('modalProductImg').src = product.image;
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductPrice').textContent = `$${product.price.toFixed(2)}`;

    // Populate Form Hidden Fields
    document.getElementById('formProductName').value = product.name;
    document.getElementById('formProductPrice').value = `$${product.price.toFixed(2)}`;

    // Show Modal
    modalOverlay.classList.add('active');
}

closeModalBtn.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
});

// Close modal when clicking outside
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
    }
});
