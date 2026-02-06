const products = [
  // MOBILES
  {
    name: "Apple iPhone 14 (Blue, 128 GB)",
    price: 57999,
    originalPrice: 69900,
    off: "17% off",
    rating: 4.6,
    category: "Mobiles",
    img: "https://tse4.mm.bing.net/th?q=Apple+iPhone+14+Blue&w=400&h=400&c=7"
  },
  {
    name: "Samsung Galaxy S23 Ultra",
    price: 124999,
    originalPrice: 149999,
    off: "16% off",
    rating: 4.7,
    category: "Mobiles",
    img: "https://tse4.mm.bing.net/th?q=Samsung+Galaxy+S23+Ultra+Green&w=400&h=400&c=7"
  },
  {
    name: "Google Pixel 7 (Snow, 128 GB)",
    price: 49999,
    originalPrice: 59999,
    off: "16% off",
    rating: 4.4,
    category: "Mobiles",
    img: "https://tse4.mm.bing.net/th?q=Google+Pixel+7+Snow&w=400&h=400&c=7"
  },
  {
    name: "OnePlus 11R 5G",
    price: 39999,
    originalPrice: 44999,
    off: "11% off",
    rating: 4.5,
    category: "Mobiles",
    img: "https://tse4.mm.bing.net/th?q=OnePlus+11R+5G&w=400&h=400&c=7"
  },
  {
    name: "Realme 11 Pro 5G",
    price: 23999,
    originalPrice: 20999,
    off: "10% off",
    rating: 4.3,
    category: "Mobiles",
    img: "https://tse4.mm.bing.net/th?q=Realme+11+Pro+5G&w=400&h=400&c=7"
  },
  {
    name: "Xiaomi 13 Pro",
    price: 79999,
    originalPrice: 89999,
    off: "11% off",
    rating: 4.5,
    category: "Mobiles",
    img: "https://tse4.mm.bing.net/th?q=Xiaomi+13+Pro&w=400&h=400&c=7"
  },
  {
    name: "Nothing Phone (2)",
    price: 44999,
    originalPrice: 54999,
    off: "18% off",
    rating: 4.4,
    category: "Mobiles",
    img: "https://tse4.mm.bing.net/th?q=Nothing+Phone+2&w=400&h=400&c=7"
  },

  // ELECTRONICS
  {
    name: "ASUS TUF Gaming F15",
    price: 52990,
    originalPrice: 75990,
    off: "30% off",
    rating: 4.4,
    category: "Electronics",
    img: "https://tse4.mm.bing.net/th?q=ASUS+TUF+Gaming+F15+Laptop&w=400&h=400&c=7"
  },
  {
    name: "Apple iPad Air 5th Gen",
    price: 54900,
    originalPrice: 59900,
    off: "8% off",
    rating: 4.7,
    category: "Electronics",
    img: "https://tse4.mm.bing.net/th?q=Apple+iPad+Air+5th+Gen&w=400&h=400&c=7"
  },
  {
    name: "Sony WH-1000XM5 Headphones",
    price: 29990,
    originalPrice: 34990,
    off: "14% off",
    rating: 4.5,
    category: "Electronics",
    img: "https://tse4.mm.bing.net/th?q=Sony+WH-1000XM5+Headphones&w=400&h=400&c=7"
  },
  {
    name: "Dell XPS 13 Plus",
    price: 149990,
    originalPrice: 164990,
    off: "9% off",
    rating: 4.2,
    category: "Electronics",
    img: "https://tse4.mm.bing.net/th?q=Dell+XPS+13+Plus&w=400&h=400&c=7"
  },
  {
    name: "Noise ColorFit Icon 2",
    price: 1299,
    originalPrice: 5999,
    off: "78% off",
    rating: 4.1,
    category: "Electronics",
    img: "https://tse4.mm.bing.net/th?q=Noise+ColorFit+Icon+2&w=400&h=400&c=7"
  },
  {
    name: "Canon EOS 3000D DSLR",
    price: 33990,
    originalPrice: 35995,
    off: "5% off",
    rating: 4.4,
    category: "Electronics",
    img: "https://tse4.mm.bing.net/th?q=Canon+EOS+3000D+DSLR&w=400&h=400&c=7"
  },
  {
    name: "Logitech G502 Hero Mouse",
    price: 3995,
    originalPrice: 5495,
    off: "27% off",
    rating: 4.6,
    category: "Electronics",
    img: "https://tse4.mm.bing.net/th?q=Logitech+G502+Hero&w=400&h=400&c=7"
  },

  // FASHION
  {
    name: "Men Regular Fit Solid T-Shirt",
    price: 299,
    originalPrice: 999,
    off: "70% off",
    rating: 3.9,
    category: "Fashion",
    img: "https://tse4.mm.bing.net/th?q=Men+Solid+Black+T-Shirt&w=400&h=400&c=7"
  },
  {
    name: "Nike Revolution 6 Running Shoes",
    price: 2495,
    originalPrice: 3695,
    off: "32% off",
    rating: 4.1,
    category: "Fashion",
    img: "https://tse4.mm.bing.net/th?q=Nike+Revolution+6+Running+Shoes&w=400&h=400&c=7"
  },
  {
    name: "Levi's Men's Slim Jeans",
    price: 1999,
    originalPrice: 3299,
    off: "39% off",
    rating: 4.0,
    category: "Fashion",
    img: "https://tse4.mm.bing.net/th?q=Levis+Mens+Slim+Jeans&w=400&h=400&c=7"
  },
  {
    name: "Casio Vintage Watch",
    price: 1695,
    originalPrice: 1695,
    off: "0% off",
    rating: 4.4,
    category: "Fashion",
    img: "https://tse4.mm.bing.net/th?q=Casio+Vintage+Watch+A158WA&w=400&h=400&c=7"
  },
  {
    name: "Ray-Ban Aviator Sunglasses",
    price: 6590,
    originalPrice: 8990,
    off: "26% off",
    rating: 4.3,
    category: "Fashion",
    img: "https://tse4.mm.bing.net/th?q=Ray-Ban+Aviator+Sunglasses&w=400&h=400&c=7"
  },
  {
    name: "Women Floral Print Kurta",
    price: 699,
    originalPrice: 1999,
    off: "65% off",
    rating: 4.2,
    category: "Fashion",
    img: "https://tse4.mm.bing.net/th?q=Women+Floral+Print+Kurta&w=400&h=400&c=7"
  },

  // APPLIANCES
  {
    name: "Samsung 198 L Direct Cool",
    price: 16490,
    originalPrice: 21990,
    off: "25% off",
    rating: 4.4,
    category: "Appliances",
    img: "https://tse4.mm.bing.net/th?q=Samsung+Single+Door+Refrigerator&w=400&h=400&c=7"
  },
  {
    name: "LG 7 kg Fully Automatic",
    price: 17490,
    originalPrice: 24990,
    off: "30% off",
    rating: 4.3,
    category: "Appliances",
    img: "https://tse4.mm.bing.net/th?q=LG+Front+Load+Washing+Machine&w=400&h=400&c=7"
  },
  {
    name: "IFB 23 L Convection Microwave",
    price: 11990,
    originalPrice: 14990,
    off: "20% off",
    rating: 4.2,
    category: "Appliances",
    img: "https://tse4.mm.bing.net/th?q=IFB+Convection+Microwave&w=400&h=400&c=7"
  },
  {
    name: "Voltas 1.5 Ton Split AC",
    price: 32990,
    originalPrice: 59990,
    off: "45% off",
    rating: 4.1,
    category: "Appliances",
    img: "https://tse4.mm.bing.net/th?q=Voltas+Split+AC+1.5+Ton&w=400&h=400&c=7"
  },
  {
    name: "Kent Grand+ Water Purifier",
    price: 16999,
    originalPrice: 21000,
    off: "19% off",
    rating: 4.5,
    category: "Appliances",
    img: "https://tse4.mm.bing.net/th?q=Kent+Grand+Plus+Water+Purifier&w=400&h=400&c=7"
  },

  // HOME
  {
    name: "Prestige Iris 750W Mixer",
    price: 2999,
    originalPrice: 4795,
    off: "37% off",
    rating: 4.2,
    category: "Home",
    img: "https://tse4.mm.bing.net/th?q=Prestige+Iris+Mixer+Grinder&w=400&h=400&c=7"
  },
  {
    name: "L-Shaped Sofa Set",
    price: 12999,
    originalPrice: 25000,
    off: "48% off",
    rating: 4.0,
    category: "Home",
    img: "https://tse4.mm.bing.net/th?q=L+Shaped+Sofa+Grey&w=400&h=400&c=7"
  },
  {
    name: "Wakefit Orthopedic Mattress",
    price: 5999,
    originalPrice: 10999,
    off: "45% off",
    rating: 4.5,
    category: "Home",
    img: "https://tse4.mm.bing.net/th?q=Wakefit+Mattress&w=400&h=400&c=7"
  },
  {
    name: "Milton Thermosteel Water Bottle",
    price: 799,
    originalPrice: 999,
    off: "20% off",
    rating: 4.4,
    category: "Home",
    img: "https://tse4.mm.bing.net/th?q=Milton+Thermosteel+Bottle&w=400&h=400&c=7"
  },
  {
    name: "Philips Smart Wi-Fi LED Bulb",
    price: 699,
    originalPrice: 1999,
    off: "65% off",
    rating: 4.1,
    category: "Home",
    img: "https://tse4.mm.bing.net/th?q=Philips+Smart+WiFi+Bulb&w=400&h=400&c=7"
  }
];

// Cart and Wishlist Logic
let cartItems = [];
let wishlistItems = [];

function addToCart(name) {
  cartItems.push(name);
  alert(`${name} added to Cart!`);
}

function addToWishlist(name) {
  if (!wishlistItems.includes(name)) {
    wishlistItems.push(name);
    alert(`${name} added to Wishlist!`);
  } else {
    alert(`${name} is already in your Wishlist!`);
  }
}

const productDiv = document.getElementById("products");
const searchBox = document.getElementById("searchBox");

function renderProducts(list) {
  productDiv.innerHTML = "";
  if (list.length === 0) {
    productDiv.innerHTML = `<h3 style="text-align:center; width:100%; padding:20px;">No Products Found</h3>`;
    return;
  }
  list.forEach(p => {
    // Generate star rating
    const ratingHtml = `<div class="rating">${p.rating} ★</div>`;

    productDiv.innerHTML += `
      <div class="card">
        <div class="card-img-container">
            <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.onerror=null; this.src='https://via.placeholder.com/150?text=Image+Unavailable'">
        </div>
        <h4>${p.name}</h4>
        <div style="display:flex; justify-content:center; margin-bottom: 5px;">
            ${ratingHtml} <span style="color:#878787; font-size:12px">(${Math.floor(Math.random() * 5000) + 100})</span>
        </div>
        <div class="price-row">
          <span class="price">₹${p.price.toLocaleString()}</span>
          <span class="original-price">₹${p.originalPrice.toLocaleString()}</span>
          <span class="off">${p.off}</span>
        </div>
        <div class="card-actions">
           <button class="btn-cart" onclick="addToCart('${p.name.replace(/'/g, "\\'")}')">Add to Cart</button>
           <button class="btn-wish-text" onclick="addToWishlist('${p.name.replace(/'/g, "\\'")}')">Wishlist</button>
        </div>
      </div>
    `;
  });
}

function filterCategory(cat) {
  const filtered = products.filter(p => p.category === cat);
  document.querySelector(".section-header h2").innerText = cat === 'Mobiles' ? 'Best of Mobiles' : `Best of ${cat}`;
  renderProducts(filtered);
}

function showAll() {
  document.querySelector(".section-header h2").innerText = "Best of Electronics & More";
  renderProducts(products);
}

// Attach Event Listener for View All button
document.querySelector(".view-all-btn").addEventListener("click", showAll);

searchBox.addEventListener("input", () => {
  const val = searchBox.value.toLowerCase();
  const searchResults = products.filter(p => p.name.toLowerCase().includes(val) || p.category.toLowerCase().includes(val));
  renderProducts(searchResults);
});

// Initial Render
renderProducts(products);
