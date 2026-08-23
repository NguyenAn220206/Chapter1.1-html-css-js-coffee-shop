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

// Giá gốc của từng sản phẩm, theo đúng thứ tự xuất hiện trên trang
const basePrices = [25000, 35000, 30000];

// Tăng size cộng thêm tiền
const sizeExtraPrice = {
    "M": 0,
    "L": 5000
};

// Chọn topping cộng thêm tiền, 
const toppingExtraPrice = {
    "Trân Châu": 5000,
    "Thạch Trái Cây": 7000,
    "Pudding": 10000
};

// Chuyển số thành chuỗi có dấu chấm ngăn cách hàng nghìn, ví dụ: 25000 -> "25.000 VND"
function formatPrice(number) {

    const numberText = number.toString();

    const thousandPart = numberText.slice(0, numberText.length - 3);
    const remainingPart = numberText.slice(numberText.length - 3);

    return thousandPart + "." + remainingPart + " VND";

}

const cards = document.querySelectorAll(".card");  

cards.forEach(function (card, index) {

    const basePrice = basePrices[index];

    const priceElement = card.querySelector(".price");

    const sizeButtons = card.querySelectorAll(".size-button");
    const toppingButtons = card.querySelectorAll(".topping-button");

    let selectedSize = "M";
    let selectedTopping = [];

    function updatePrice() {
        let totalpricetopping = 0;
        selectedTopping.forEach(function (toppingName){
            totalpricetopping = totalpricetopping + toppingExtraPrice[toppingName];
        });
        const total = basePrice + sizeExtraPrice[selectedSize] + totalpricetopping;

        priceElement.textContent = formatPrice(total);

    }

    sizeButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            sizeButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            selectedSize = button.textContent.trim();

            updatePrice();

        });

    });

    toppingButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            button.classList.toggle("active");
            
            const toppingName = button.textContent.trim();

            if(button.classList.contains("active")){
                selectedTopping.push(toppingName);
            } else{
                selectedTopping = selectedTopping.filter(function (name){
                    return name !== toppingName;
                });
            }

            updatePrice();

        });

    });
    const productButtons = card.querySelector(".product-button");

    productButtons.addEventListener("click", function () {
            const productName = card.querySelector("h3").textContent;
            const productsize = selectedSize;
            let producttopping=0;
            if(selectedTopping.length > 0){
                producttopping = selectedTopping.join(", ");
            }
            else{
                producttopping = "Không có";
            }
                    
        alert("You selected: " + productName + "\n" + "Size: " + productsize + "\n" + "Topping: " + producttopping);

        });
});


