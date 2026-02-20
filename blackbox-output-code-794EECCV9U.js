// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Shopping Cart Logic
let cartCount = 0;
const cartCountElement = document.getElementById('cart-count');

function addToCart() {
    cartCount++;
    cartCountElement.innerText = cartCount;
    
    // Simple animation feedback
    cartCountElement.style.transform = 'scale(1.5)';
    setTimeout(() => {
        cartCountElement.style.transform = 'scale(1)';
    }, 200);
    
    alert("Item added to cart!");
}