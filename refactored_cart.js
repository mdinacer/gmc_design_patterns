const ShoppingCart = (function() {
    let cart = [];

    function findItem(name) {
        return cart.find(item => item.name === name);
    }

    return {
        addItem: function(name, quantity, price) {
            let existing = findItem(name);
            if (existing) {
                existing.quantity += quantity;
            } else {
                cart.push({ name, quantity, price });
            }
        },

        viewCart: function() {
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
        },

        removeItem: function(name) {
            cart = cart.filter(item => item.name !== name);
        },

        clearCart: function() {
            cart = [];
        }
    };
})();

// Example usage
ShoppingCart.addItem("Apple", 2, 1.5);
ShoppingCart.addItem("Orange", 3, 2.0);
ShoppingCart.viewCart();
ShoppingCart.removeItem("Apple");
ShoppingCart.viewCart();