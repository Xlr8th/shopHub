// Sample Product Catalog
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 25000,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 45000,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
        id: 3,
        name: "Cotton T-Shirt",
        price: 5000,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
    },
    {
        id: 4,
        name: "Denim Jeans",
        price: 12000,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400"
    },
    {
        id: 5,
        name: "JavaScript Book",
        price: 8000,
        category: "books",
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400"
    },
    {
        id: 6,
        name: "Coffee Maker",
        price: 35000,
        category: "home",
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400"
    },
    {
        id: 7,
        name: "Smartphone",
        price: 150000,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
    },
    {
        id: 8,
        name: "Sneakers",
        price: 18000,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400"
    }
];

// TODO: Create application state
// - cart: array of cart items (each item: { product, quantity })
// - currentFilter: string for active category (default: 'all')
let cart = [];
let currentFilter = 'all';

// TODO: Create 'findProductById' function that:
// - Takes productId
// - Searches products array for matching id
// - Returns the product object or undefined
// - Use a for...of loop
const findProductById = (productId) => {
    for (let product of products) {
        if ( product.id === productId) {
            return product;
        }
    }
    return undefined;
};

// TODO: Create 'findCartItem' function that:
// - Takes productId
// - Searches cart for item with matching product.id
// - Returns cart item or undefined
// - Use a for...of loop
const findCartItem = (productId) => {
    for (let item of cart) {
        if (item.product.id === productId) {
            return item;
        }
    }
    return undefined;

};

// TODO: Create 'addToCart' function that:
// - Takes productId
// - Finds the product using findProductById
// - Uses optional chaining to safely access product
// - If product doesn't exist, return early
// - Check if item already in cart using findCartItem
// - If in cart: increase quantity (immutably - create new cart array)
// - If not in cart: add new item with quantity 1 (immutably)
// - After updating cart, call: renderCart() and updateCartCount()
const addToCart = (productId) => {
    const product = findProductById(productId);
    if (!product?.id) return;
    const existingItem = findCartItem(productId);
    if (existingItem) {
        // i dont know map yet
        let newCart = [];
        for (let item of cart) {
            if (item.product.id === productId) {
                newCart = [...newCart, { ...item, quantity: item.quantity + 1}]
            }
            else {
                newCart = [...newCart, item];
            }
        }
        cart = newCart;
    }
    else {
        cart = [...cart, { product, quantity: 1}];
    };
    renderCart();
    updateCartCount();
};

// TODO: Create 'updateQuantity' function that:
// - Takes productId and newQuantity
// - If newQuantity <= 0, call removeFromCart(productId) and return
// - Otherwise, update the quantity immutably using map
// - Call renderCart() and updateCartCount()
const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    // idont know map yet
    let newCart = [];
    for (let item of cart) {
        if (item.product.id === productId) {
            newCart = [...newCart, { ...item, quantity: newQuantity}]
        }
        else {
            newCart = [...newCart, item];
        }
    }
    cart = newCart;
    
    renderCart();
    updateCartCount();
};

//TODO: Create 'removeFromCart' function that:
// - Takes productId
// - Creates new cart array WITHOUT the item (use for...of to rebuild)
// - Update cart variable
// - Call renderCart() and updateCartCount()
const removeFromCart = (productId) => {
    let newCart = [];
    for (let item of cart) {
        if (item.product.id !== productId) {
            newCart = [...newCart, item ];
        }
    };
    cart = newCart;
    renderCart();
    updateCartCount();
};

//TODO: Create 'calculateCartTotals' function that:
// - No parameters needed (uses cart variable)
// - If cart is empty, return { subtotal: 0, tax: 0, total: 0 }
// - Loop through cart with for...of
// - For each item: add (item.product.price * item.quantity) to subtotal
// - Calculate tax: subtotal * 0.075 (7.5%)
// - Calculate total: subtotal + tax
// - Return { subtotal, tax, total }
const calculateCartTotals = () => {
    if (cart.length === 0) {
        return { subtotal: 0, tax: 0, total: 0};
    };
    let subtotal = 0;
    for (let item of cart) {
        subtotal += item.product.price * item.quantity;
    };
    let tax = subtotal * 0.075;
    let total = subtotal + tax;

    return { subtotal, tax, total };
    
};

// TODO: Create 'formatCurrency' function that:
// - Takes amount (number)
// - Returns formatted string: "₦25,000"
// - Use toLocaleString() with 'en-NG' locale
// - Use nullish coalescing to default to 0 if amount is null/undefined
// - Example: formatCurrency(25000) → "₦25,000"
const formatCurrency = (amount) => {
    const formatted = (amount ?? 0).toLocaleString('en-NG');
    return `₦${formatted}`;
} 

// TODO: Create 'createProductCardHTML' function that:
// - Takes product object
// - Uses destructuring to extract: id, name, price, category, image
// - Uses template literals to create HTML
// - Returns HTML string for product card
// - Button should have: onclick="addToCart(${id})"
// - Use formatCurrency for price

const createProductCardHTML = (product) => {
    const {id, name, price, category, image } = product
    return `
    <div class='product-card'>
        <img src='${image}' alt='${name}' class='product-image' />
        <div class='product-info'>
            <div class='product-category'>
                ${category}
            </div>
            <div class='product-name'>
                ${name}
            </div>
            <div class='product-price'>
                ${formatCurrency(price)}
            </div>
            <button class="add-to-cart-btn" onclick='addToCart(${id})'>
                Add to cart
            </button>
        </div>
    </div>`;
};

// TODO: Create 'createCartItemHTML' function that:
// - Takes item object: { product, quantity }
// - Uses destructuring to extract product details
// - Creates HTML for cart item with:
//   - Product image, name, price
//   - Quantity controls: - button, quantity display, + button
//   - Remove button
// - Buttons should call:
//   - Decrease: onclick="updateQuantity(${id}, ${quantity - 1})"
//   - Increase: onclick="updateQuantity(${id}, ${quantity + 1})"
//   - Remove: onclick="removeFromCart(${id})"

const createCartItemHTML = (item) => {
    const { product, quantity }= item;
    const { id, name, price, image } = product;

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
                <button class='remove-btn' onclick='removeFromCart(${id})'>Remove</button>
            </div>
            <div class='cart-item-total'>Total: ${formatCurrency(itemTotal)}</div>
        </div>
    </div> `
};

// TODO: Create 'getFilteredProducts' function that:
// - Takes category string
// - If category is 'all', return all products
// - Otherwise, return only products matching that category
// - Use for...of loop to build filtered array
// - Return the filtered array

const getFilteredProducts = (category) => {
    if (category === 'all') {
        return products;
    }
    
    let newProducts = [];
    for (let product of products) {
        if (product.category === category) {
          newProducts = [...newProducts, product];  
        };
    }
    return newProducts;
    
};

// TODO: Create 'renderProducts' function that:
// - Gets filtered products using getFilteredProducts(currentFilter)
// - Creates HTML for each product using createProductCardHTML
// - Updates #products-grid innerHTML with all product cards
// - Use for...of loop

const renderProducts = () => {
    const filteredProducts = getFilteredProducts(currentFilter);
    const display = document.getElementById('products-grid');
    let html = ''
    for (let product of filteredProducts) {
        html += createProductCardHTML(product);
    }
    display.innerHTML = html;

}

// TODO: Create 'renderCart' function that:
// - Creates HTML for each cart item using createCartItemHTML
// - Updates #cart-items innerHTML
// - Shows #cart-empty if cart is empty, hides it if cart has items
// - Shows #cart-items if cart has items, hides it if empty
// - Calculates totals using calculateCartTotals()
// - Updates #cart-subtotal, #cart-tax, #cart-total with formatted values

const renderCart = () => {
    const displayCartItems = document.getElementById('cart-items')
    const displayEmptyCart = document.getElementById('cart-empty');

    if (cart.length === 0) {
        displayEmptyCart.style.display = 'block';
        displayCartItems.style.display = 'none';    
    }
    else {
        displayEmptyCart.style.display = 'none';
        displayCartItems.style.display = 'block'
    }
    let html = '';
    for (let item of cart) {
        html += createCartItemHTML(item);
    }
    displayCartItems.innerHTML = html;

    const { subtotal, tax, total } = calculateCartTotals();
    document.getElementById('cart-subtotal').textContent = formatCurrency(subtotal);
    document.getElementById('cart-tax').textContent = formatCurrency(tax);
    document.getElementById('cart-total').textContent = formatCurrency(total);

};
// TODO: Create 'updateCartCount' function that:
// - Calculates total number of items in cart (sum of all quantities)
// - Updates #cart-count element with the number
// - Use for...of loop to sum quantities

const updateCartCount = () => {
    let totalItems = 0;
    for (let item of cart) {
        totalItems += item.quantity;
    }
    document.getElementById('cart-count').textContent = totalItems;
};
// TODO: Create 'toggleCart' function that:
// - Gets #cart-sidebar element
// - Toggles the 'active' class
// - This shows/hides the cart sidebar

const toggleCart = () => {
    const cartSidebar = document.getElementById('cart-sidebar')
    cartSidebar.classList.toggle('active')
}

// TODO: Create 'filterByCategory' function that:
// - Takes category string
// - Updates currentFilter variable
// - Removes 'active' class from all filter buttons
// - Adds 'active' class to clicked button
// - Calls renderProducts()

const filterByCategory = (category, clickedBtn) => {
    currentFilter = category;

    const allButtons = document.getElementsByClassName('filter-btn');
    for (let button of allButtons) {
        button.classList.remove('active');
    };

    // Find and activate the clicked button (I can use onclick="filterByCategory('electronics, this')" in HTML) i used this because i dont know .forEach i dont know if it will work

    clickedBtn.classList.add('active');

    renderProducts();

};

renderProducts();
renderCart();
updateCartCount();
