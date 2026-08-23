// =========================
// Dark Mode
// =========================

const darkModeButton = document.querySelector("#darkModeButton");

darkModeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        darkModeButton.textContent = "Light Mode";
    } else {
        darkModeButton.textContent = "Dark Mode";
    }

});


// =========================
// Order Button
// =========================

const orderButton = document.querySelector("#orderButton");

orderButton.addEventListener("click", function () {

    alert("Cảm ơn! Đơn hàng của bạn đã được nhận.");

});


// =========================
// CTA Button
// =========================

const ctaButton = document.querySelector("#ctaButton");

ctaButton.addEventListener("click", function () {

    alert("Cảm ơn đã ghé qua");

});


// =========================
// Size & Topping Button
// =========================

// Giá gốc của từng sản phẩm
const basePrices = [25000, 35000, 30000];


// Tăng size cộng thêm tiền
const sizeExtraPrice = {
    "M": 0,
    "L": 5000
};


// Giá topping
const toppingExtraPrice = {
    "Trân Châu": 5000,
    "Thạch Trái Cây": 7000,
    "Pudding": 10000
};


// =========================
// Format Price
// =========================

// Chuyển số thành dạng:
// 25000 -> 25.000 VND

function formatPrice(number) {

    const numberText = number.toString();

    const thousandPart = numberText.slice(0, numberText.length - 3);
    const remainingPart = numberText.slice(numberText.length - 3);

    return thousandPart + "." + remainingPart + " VND";

}


// =========================
// Shopping Cart
// =========================

// Mảng lưu các sản phẩm trong giỏ hàng
const cart = [];


// Lấy các phần tử của Cart trong HTML
const cartItemsElement = document.querySelector("#cartItems");
const cartTotalElement = document.querySelector("#cartTotal");
const cartMessageElement = document.querySelector("#cartMessage");


// =========================
// Products
// =========================

const cards = document.querySelectorAll(".card");

cards.forEach(function (card, index) {

    // Giá gốc của sản phẩm hiện tại
    const basePrice = basePrices[index];

    // Phần tử hiển thị giá
    const priceElement = card.querySelector(".price");

    // Các nút size
    const sizeButtons = card.querySelectorAll(".size-button");

    // Các nút topping
    const toppingButtons = card.querySelectorAll(".topping-button");


    // Size mặc định
    let selectedSize = "M";


    // Danh sách topping được chọn
    let selectedTopping = [];


    // =========================
    // Update Product Price
    // =========================

    function updatePrice() {

        let totalPriceTopping = 0;


        // Tính tổng tiền topping
        selectedTopping.forEach(function (toppingName) {

            totalPriceTopping =
                totalPriceTopping + toppingExtraPrice[toppingName];

        });


        // Tính tổng giá sản phẩm
        const total =
            basePrice +
            sizeExtraPrice[selectedSize] +
            totalPriceTopping;


        // Hiển thị giá mới
        priceElement.textContent = formatPrice(total);

    }


    // =========================
    // Size Button
    // =========================

    sizeButtons.forEach(function (button) {

        button.addEventListener("click", function () {


            // Bỏ active khỏi tất cả nút size
            sizeButtons.forEach(function (btn) {

                btn.classList.remove("active");

            });


            // Active nút được chọn
            button.classList.add("active");


            // Lấy size
            selectedSize = button.textContent.trim();


            // Cập nhật giá
            updatePrice();

        });

    });


    // =========================
    // Topping Button
    // =========================

    toppingButtons.forEach(function (button) {

        button.addEventListener("click", function () {


            // Bật / tắt active
            button.classList.toggle("active");


            // Lấy tên topping
            const toppingName = button.textContent.trim();


            if (button.classList.contains("active")) {

                // Thêm topping vào danh sách
                selectedTopping.push(toppingName);

            } else {

                // Xóa topping khỏi danh sách
                selectedTopping = selectedTopping.filter(function (name) {

                    return name !== toppingName;

                });

            }


            // Cập nhật giá
            updatePrice();

        });

    });


    // =========================
    // Add To Cart
    // =========================

    const productButton =
        card.querySelector(".product-button");


    productButton.addEventListener("click", function () {


        // Lấy tên sản phẩm
        const productName =
            card.querySelector("h3").textContent.trim();


        // Lấy size
        const productSize = selectedSize;


        // Lấy topping
        let productTopping = "Không có";


        if (selectedTopping.length > 0) {

            productTopping =
                selectedTopping.join(", ");

        }


        // =========================
        // Tính giá sản phẩm
        // =========================

        let totalToppingPrice = 0;


        selectedTopping.forEach(function (toppingName) {

            totalToppingPrice +=
                toppingExtraPrice[toppingName];

        });


        const productPrice =
            basePrice +
            sizeExtraPrice[selectedSize] +
            totalToppingPrice;


        // =========================
        // Thêm sản phẩm vào Cart
        // =========================

        cart.push({

            name: productName,

            size: productSize,

            topping: productTopping,

            price: productPrice

        });


        // Hiển thị lại Cart
        renderCart();


        // Thông báo
        alert("Đã thêm sản phẩm vào giỏ hàng!");

    });

});


// =========================
// Render Shopping Cart
// =========================

function renderCart() {


    // Xóa nội dung Cart cũ
    cartItemsElement.innerHTML = "";


    // =========================
    // Cart Empty
    // =========================

    if (cart.length === 0) {

        cartMessageElement.textContent =
            "Giỏ hàng đang trống.";

        cartTotalElement.textContent =
            "0 VND";

        return;
    }


    // Cart có sản phẩm
    cartMessageElement.textContent =
        "Sản phẩm trong giỏ hàng:";


    // Tổng tiền
    let total = 0;


    // =========================
    // Hiển thị từng sản phẩm
    // =========================

    cart.forEach(function (item, index) {


        // Cộng tiền
        total += item.price;


        // Tạo div sản phẩm
        const cartItem =
            document.createElement("div");


        cartItem.classList.add("cart-item");


        // Nội dung sản phẩm
        cartItem.innerHTML = `

            <div class="cart-item-info">

                <h3>${item.name}</h3>

                <p>
                    Size: ${item.size}
                </p>

                <p>
                    Topping: ${item.topping}
                </p>

                <p class="cart-item-price">
                    ${formatPrice(item.price)}
                </p>

            </div>


            <button
                class="remove-button"
                data-index="${index}">
                Remove
            </button>

        `;


        // Thêm sản phẩm vào Cart
        cartItemsElement.appendChild(cartItem);

    });


    // =========================
    // Update Total
    // =========================

    cartTotalElement.textContent =
        formatPrice(total);


    // =========================
    // Remove Button
    // =========================

    const removeButtons =
        cartItemsElement.querySelectorAll(".remove-button");


    removeButtons.forEach(function (button) {


        button.addEventListener("click", function () {


            // Lấy vị trí sản phẩm
            const index =
                Number(button.dataset.index);


            // Xóa sản phẩm khỏi Cart
            cart.splice(index, 1);


            // Render lại Cart
            renderCart();

        });

    });

}


// =========================
// Initial Cart
// =========================

// Khi mới mở website,
// Cart đang trống.

renderCart();