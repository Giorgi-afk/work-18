const loadingDiv = document.getElementById('loading');
const productsDiv = document.getElementById('products');
const filterInput = document.getElementById('filterInput');

let productsData = [];

async function fetchProducts() {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    productsData = await response.json();
    displayProducts(productsData);
  } catch (error) {
    loadingDiv.textContent = 'პროდუქტების ჩატვირთვა ვერ მოხერხდა';
  } finally {
    if (productsData.length) {
      loadingDiv.style.display = 'none';
    }
  }
}

function displayProducts(products) {
  loadingDiv.style.display = 'none';
  productsDiv.innerHTML = '';
  products.forEach(product => {
    const productDiv = document.createElement('div');
    productDiv.className = 'product';
    productDiv.innerHTML = `
      <h3>${product.title}</h3>
      <img src="${product.image}" alt="${product.title}" />
      <p>ფასი: $${product.price}</p>
    `;
    productsDiv.appendChild(productDiv);
  });
}

filterInput.addEventListener('input', () => {
  const filterText = filterInput.value.toLowerCase();
  const filteredProducts = productsData.filter(p => p.title.toLowerCase().includes(filterText));
  displayProducts(filteredProducts);
});

fetchProducts();
