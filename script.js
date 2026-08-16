const searchInput = document.querySelector(
    'input[placeholder*="Search"]'
);

const mealCards = document.querySelectorAll(".menu-card");

if (searchInput) {

    searchInput.addEventListener("input", function () {

        const searchText = searchInput.value.toLowerCase().trim();

        mealCards.forEach(function (card) {

            const mealName = card.querySelector("h3");

            if (mealName) {

                const name = mealName.textContent.toLowerCase();

                if (name.includes(searchText)) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }

            }

        });

    });

}
// =============================
// CART FUNCTIONALITY
// =============================

const cartItems = document.querySelectorAll(".cart-item");
const subtotalElement = document.querySelector(".summary-row strong");
const totalElement = document.querySelector(".summary-total strong");

const deliveryFee = 500;

function updateCartTotal() {

    let subtotal = 0;

    cartItems.forEach(function (item) {

        const priceElement = item.querySelector(".cart-price");
        const quantityElement = item.querySelector(".cart-quantity span");

        if (priceElement && quantityElement) {

            const price = Number(
                priceElement.textContent
                    .replace("₦", "")
                    .replace(",", "")
                    .trim()
            );

            const quantity = Number(quantityElement.textContent);

            subtotal += price * quantity;
        }
    });

    if (subtotalElement) {
        subtotalElement.textContent =
            "₦" + subtotal.toLocaleString();
    }

    if (totalElement) {
        totalElement.textContent =
            "₦" + (subtotal + deliveryFee).toLocaleString();
    }
}


// PLUS AND MINUS BUTTONS

cartItems.forEach(function (item) {

    const buttons = item.querySelectorAll(".cart-quantity button");
    const quantityElement = item.querySelector(".cart-quantity span");

    if (buttons.length >= 2 && quantityElement) {

        // Minus button
        buttons[0].addEventListener("click", function () {

            let quantity = Number(quantityElement.textContent);

            if (quantity > 1) {
                quantity--;
                quantityElement.textContent = quantity;
                updateCartTotal();
            }

        });


        // Plus button
        buttons[1].addEventListener("click", function () {

            let quantity = Number(quantityElement.textContent);

            quantity++;
            quantityElement.textContent = quantity;

            updateCartTotal();
        });
    }


    // REMOVE ITEM

    const removeButton = item.querySelector(".remove-item");

    if (removeButton) {

        removeButton.addEventListener("click", function () {

            item.remove();

            updateCartTotal();
        });
    }

});


// Calculate total when page loads
updateCartTotal();