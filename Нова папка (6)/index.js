const products = [
  {
    id: 1,
    title: "iPhone 9",
    description: "An apple mobile which is nothing like apple",
    price: 549,
    discountPercentage: 12.96,
    brand: "Apple",
    category: "smartphones",
    thumbnail: "https://cdn.dummyjson.com/product-images/1/thumbnail.jpg"
  },
  {
    id: 2,
    title: "Samsung Galaxy S23",
    description: "New Samsung flagship smartphone",
    price: 899,
    discountPercentage: 10.25,
    brand: "Samsung",
    category: "smartphones",
    thumbnail: "https://cdn.dummyjson.com/product-images/2/thumbnail.jpg"
  }
  // можна додати решту 30 об’єктів
];

function addToCart(id) {
  console.log("ID продукту:", id);
}

const container = document.getElementById("products");

products.forEach(p => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <span class="discount">${p.discountPercentage}%</span>
    <img src="${p.thumbnail}" alt="${p.title}">
    <h3>${p.title}</h3>
    <p>${p.description}</p>
    <div class="price">$${p.price}</div>
    <div class="fa fa-shopping-cart" onclick="addToCart(${p.id})"></div>
  `;
  container.appendChild(card);
});
