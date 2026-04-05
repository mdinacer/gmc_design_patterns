// Global variable to store cart items
let cart = [];

// funtion to add an item to the cart
function addItem(name, quantity, price) {
    let existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ name, quantity, price });
    }
}

// Function to view the cart and total price
function viewCart() {
    if (cart.length === 0) {
        console.log("Cart is empty");
        return;
    }
    let total = 0;
    cart.forEach(item => {
        let itemTotal = item.quantity * item.price;
        console.log(`${item.name} (x${item.quantity}) - ${itemTotal.toFixed(2)} TND`);
        total += itemTotal;
    });
    console.log(`Total: ${total.toFixed(2)} TND`);
}

// Function to remove an item from the cart by name
function removeItem(name) {
    cart = cart.filter(item => item.name !== name);
}

// funtion to clear all items from the cart
function clearCart() {
    cart = [];
}

// Example usage
addItem("Apple", 2, 1.5);
addItem("Orange", 3, 2.0);
viewCart(); // Should show Apple and Orange with totals
removeItem("Apple");
viewCart(); // Should show only Orange