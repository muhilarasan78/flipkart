const products = [
  "Mobile Phone",
  "Laptop",
  "Headphones",
  "Smart Watch",
  "overhead headphones",
  "Wireless Charger",
];

const productList = document.getElementById("productList");

products.forEach(item => {
  productList.innerHTML += `
    <div class="card">
      <h3>${item}</h3>
      <p>free</p>
      <button onclick="buy()">buy</button>
    </div>
  `;
});
