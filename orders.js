const orders =
  JSON.parse(localStorage.getItem("orders")) || [];

const ordersContainer =
  document.getElementById("orders");

if (orders.length === 0) {

  ordersContainer.innerHTML = `
    <p style="text-align:center;">
      No orders yet
    </p>
  `;

} else {

  orders.reverse().forEach(order => {

    let itemsHTML = "";

    order.items.forEach(item => {

      itemsHTML += `

        <div class="order-item">

          <img src="${item.image}" width="80">

          <div>
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
          </div>

        </div>

      `;

    });

    ordersContainer.innerHTML += `

      <div class="order-box">

        <h2>Order</h2>

        <p>
          ${order.date}
        </p>

        <p>
          Payment ID:
          ${order.paymentId}
        </p>

        ${itemsHTML}

      </div>

    `;

  });

}