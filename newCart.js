const products = [
    {
        id: 1,
        name: 'Wireless Headphone',
        price: 25000,
        category: 'Electronics',
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        id: 2,
        name: 'Smart Watch',
        price: 45000,
        category: 'Electronics',
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
        id: 3,
        name: 'Cotton T-Shirt',
        price: 5000,
        category: 'Clothing',
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
    },
    {
        id: 4,
        name: 'Denim Jeans',
        price: 12000,
        category: 'Clothing',
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400"
    },
    {
        id: 5,
        name: 'JavaScript Book',
        price: 8000,
        category: 'Books',
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400"
    },
    {
        id: 6,
        name: 'Coffe Maker',
        price: 35000,
        category: 'Home',
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400"
    },
    {
        id: 7,
        name: 'Smart Phone',
        price: 150000,
        category: 'Electronics',
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
    },
    {
        id: 8,
        name: 'Sneakers',
        price: 18000,
        category: 'Clothing',
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400"
    }
]

let cart = [];
let currentFilter = 'all';

const findProduct = (productId) => {
    for (let product of products){
        if (product.id === productId) {
            return product;
        }
    }
    return undefined;
};

const findItemCart = (productId) => {
    for (let item of cart) {
        if (item.product.id === productId) {
            return item;
        }
    }
    return undefined;
};

const addToCart = (productId) => {
    const product = findProduct(productId);
    if (!product) return;
    const item = findItemCart(productId);
    if (item) {
        let newCart = [];
        for (let item of cart) {
            if (item.product.id === productId) {
                newCart = [...newCart, {...item, quantity: item.quantity + 1}];
            }
            else {
                newCart = [...newCart, item];
            }
        }
        cart = newCart;
    }
    else {
        cart = [...cart, {product, quantity: 1}];
    }
    renderCart();
    updateCartCount();
};

const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    let newCart = [];
    for (let item of cart) {
        if (item.product.id === productId) {
            newCart = [...newCart, {...item, quantity: newQuantity}];
        }
        else {
            newCart = [...newCart, item]
        }
    }
    cart = newCart;
    renderCart();
    updateCartCount();
};

const removeFromCart = (productId) => {
    let newCart = [];
    for (let item of cart) {
        if (item.product.id !== productId) {
            newCart = [...newCart, item];
        }
    }
    cart = newCart;
    renderCart();
    updateCartCount();
};

const updateCartCount = () => {
    let totalItems = 0;
    for (let item of cart) {
        totalItems += item.quantity;        
    }
    let cartCount = document.getElementById('cart-count')

    cartCount.textContent = totalItems;
};

const toggleCart = () => {
    const cartSidebar = document.querySelector('#cart-sidebar');
    cartSidebar.classList.toggle('active');

};

const calculateCartTotals = () => {
    if (cart.length === 0) {
        return {subtotal: 0, tax: 0, total: 0};
    }
    let subtotal = 0;
    for (let item of cart) {
        subtotal += item.product.price * item.quantity;
    }
    let tax = subtotal * 0.075;
    let total = subtotal + tax;

    return { subtotal, tax, total };

};

const formatCurrency = (amount = 0) => {
    const formatted = (amount).toLocaleString('en-NG');
    return `₦${formatted}`;
}

const createProductCardHTML = (product) => {
    const { name, id, price, image, category } = product;
    return `
    <div class="product-card">
        <img src="${image}" alt="${name}" class="product-image" />
        <div class="product-info">
            <div class="product-category">
                ${category}
            </div>
            <div class="product-name">
                ${name}
            </div>
            <div class="product-price">
                ${formatCurrency(price)}
            </div>
            <button class="add-to-cart-btn" onclick="addToCart(${id})">
                Add to cart
            </button>
        </div>
    </div>
    `
};

const createCartItemHTML = (item) => {
    const {product, quantity} = item;
    const {name, id, image, price} = product;
    const itemTotal = price * quantity;
    return `
    <div class='cart-item'>
        <img src='${image}' alt='${name}' class='cart-item-image' />
        <div class='cart-item-details'>
            <div class='cart-item-name'> ${name} </div>
            <div class='cart-item-price'> ${formatCurrency(price)} each </div>
            <div class='cart-item-controls'>
                <button class='qty-btn' onclick='updateQuantity(${id}, ${quantity - 1})'>-</button>
                <span class='cart-item-quantity'>${quantity}</span>
                <button class='qty-btn' onclick='updateQuantity(${id}, ${quantity + 1})'>+</button>
                <button class='remove-btn' onclick='removeFromCart(${id})'><i class="fa-solid fa-trash-can"></i></button>
            </div>
            <div class='cart-item-total'>Total: ${formatCurrency(itemTotal)}</div>
        </div>
    </div>
    `
};

const getFilteredProducts = (category) => {
    if (category === 'all') {
        return products;
    }
    let newProducts = [];
    for (let product of products) {
        if(product.category === category) {
            newProducts = [...newProducts, product]; 
        }
    }
    return newProducts;
};

const filterByCategory = (category, clickedBtn) => {
    currentFilter = category;
    
    const filterBtn = document.getElementsByClassName('filter-btn');
    for (let btn of filterBtn) {
        btn.classList.remove('active');
    }
    clickedBtn.classList.add('active');

    renderProducts();
};

const renderProducts = () => {
    const filteredProducts = getFilteredProducts(currentFilter);
    const display = document.getElementById('products-grid')
    let html = '';
    for (let product of filteredProducts) {
        html += createProductCardHTML(product)
    }
    display.innerHTML = html;

};

const renderCart = () => {
    const displayEmptyCart = document.getElementById('cart-empty');
    let html = '';
    const displayCartItems = document.getElementById('cart-items')
    if (cart.length === 0) {
        displayEmptyCart.style.display = 'block'
        displayCartItems.style.display = 'none'
    }
    else {
        displayCartItems.style.display = 'block';
        displayEmptyCart.style.display = 'none'
    }
    for (let item of cart) {
        html += createCartItemHTML(item);
    }
    displayCartItems.innerHTML = html;

    const { subtotal, tax, total } = calculateCartTotals()
    document.getElementById('cart-subtotal').textContent = formatCurrency(subtotal);
    document.getElementById('cart-tax').textContent = formatCurrency(tax);
    document.getElementById('cart-total').textContent = formatCurrency(total);
}

renderProducts();
renderCart();
updateCartCount();
