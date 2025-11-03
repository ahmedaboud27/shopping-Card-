document.addEventListener("DOMContentLoaded", function () {
  const items = document.querySelectorAll(".Item");
  const totalInput = document.getElementById("finalPrice");

  function updateTotal() {
    let total = 0;
    document.querySelectorAll(".Item").forEach((item) => {
      const price = parseFloat(item.querySelector(".price").textContent);
      const quantity = parseInt(item.querySelector(".Quant").value.trim());
      total += price * quantity;
    });
    totalInput.value = total.toFixed(2);
  }

  items.forEach((item) => {
    const plusBtn = item.querySelector(".plus-btn");
    const minusBtn = item.querySelector(".minus-btn");
    const deleteBtn = item.querySelector(".delete");
    const likeBtn = item.querySelector(".like i");
    const quantityInput = item.querySelector(".Quant");
    const priceElement = item.querySelector(".price");
    const basePrice = parseFloat(priceElement.textContent);

    // زيادة الكمية
    plusBtn.addEventListener("click", function () {
      let q = parseInt(quantityInput.value.trim());
      q++;
      quantityInput.value = q;
      priceElement.textContent = (basePrice * q).toFixed(2);
      updateTotal();
    });

    // إنقاص الكمية
    minusBtn.addEventListener("click", function () {
      let q = parseInt(quantityInput.value.trim());
      if (q > 1) {
        q--;
        quantityInput.value = q;
        priceElement.textContent = (basePrice * q).toFixed(2);
        updateTotal();
      }
    });

    // حذف المنتج
    deleteBtn.addEventListener("click", function () {
      item.remove();
      updateTotal();
    });

    // إعجاب ❤️
    likeBtn.addEventListener("click", function () {
      likeBtn.classList.toggle("text-danger");
    });
  });

  // تحديث السعر الجملي عند التحميل
  updateTotal();
});
