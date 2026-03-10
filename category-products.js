//category page script
//category-products.js
// Product Data


    // Display Products
    function displayProducts(products) {
        const productsGrid = document.getElementById('productsGrid');
        const resultsCount = document.getElementById('resultsCount');
        
        resultsCount.textContent = `Showing ${products.length} product${products.length !== 1 ? 's' : ''}`;
        if (products.length === 0) {
            productsGrid.innerHTML = `
                <div class="no-products">
                    <i class="fas fa-search"></i>
                    <h3>No products found</h3>
                    <p>Try adjusting your filters</p>
                </div>
            `;
            return;
        }
        productsGrid.innerHTML = products.map(product => `
            <div class="product-card">
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    ${product.discount > 0 ? `<div class="discount-badge">-${product.discount}%</div>` : ''}
                    
                </div>
                <div class="product-info">
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-rating">
                        <span class="stars">${getStars(product.rating)}</span>
                        <span class="rating-count">(${product.reviews})</span>
                    </div>
                    <div class="product-footer">
                        <div class="product-price">
                            <span class="price-current">$${product.price.toFixed(2)}</span>
                            ${product.originalPrice ? `<span class="price-original">$${product.originalPrice.toFixed(2)}</span>` : ''}
                        </div>
                        <button class="add-to-cart-btn" onclick="addToCartFromDetail()">
                            <i class="fas fa-cart-plus"></i>
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Apply Filters
    function applyFilters() {
        let filteredProducts = [...productsData];
        // Category Filter
        const categoryCheckboxes = document.querySelectorAll('#protein, #preworkout, #creatine, #bcaa, #vitamins, #fatburner');
        const selectedCategories = Array.from(categoryCheckboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value);
        
        if (selectedCategories.length > 0) {
            filteredProducts = filteredProducts.filter(p => selectedCategories.includes(p.category));
        }
        // Price Range Filter
        const minPrice = parseFloat(document.getElementById('minPrice').value);
        const maxPrice = parseFloat(document.getElementById('maxPrice').value);
        filteredProducts = filteredProducts.filter(p => p.price >= minPrice && p.price <= maxPrice);
        // Rating Filter
        const selectedRating = document.querySelector('input[name="rating"]:checked')?.value || 0;
        if (selectedRating > 0) {
            filteredProducts = filteredProducts.filter(p => p.rating >= parseFloat(selectedRating));
        }
        // Discount Filter
        const discountCheckboxes = document.querySelectorAll('#discount50, #discount40, #discount30, #discount20, #discount10');
        const selectedDiscounts = Array.from(discountCheckboxes)
            .filter(cb => cb.checked)
            .map(cb => parseInt(cb.value));
        
        if (selectedDiscounts.length > 0) {
            const minDiscount = Math.min(...selectedDiscounts);
            filteredProducts = filteredProducts.filter(p => p.discount >= minDiscount);
        }
        // Sort Products
        const sortValue = document.getElementById('sortDropdown').value;
        switch(sortValue) {
            case 'price-low':
                filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                filteredProducts.sort((a, b) => b.rating - a.rating);
                break;
            case 'name':
                filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }
        displayProducts(filteredProducts);
    }


    // Show Toast
    function showToast(message) {
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        `;
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }
//main page script
// PRODUCT DATA
    const products = [
      {id: 1, name: "Big Muscle Carnage Preworkout", price: 1100, image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400", category: "PreWorkouts", description: "High-intensity pre-workout formula designed to maximize your energy, focus, and endurance during intense training sessions."},
      {id: 2, name: "Muscleblaze Biozyme Whey Protein 1kg", price: 2700, image: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=400", category: "Whey Protein", description: "Enhanced absorption whey protein with added digestive enzymes for better protein utilization and muscle recovery."},
      {id: 3, name: "Exalt Priority Whey Protein 1kg", price: 2600, image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400", category: "Whey Protein", description: "Premium quality whey protein isolate for lean muscle building and faster recovery post-workout."},
      {id: 4, name: "ON Creatine 250gms", price: 700, image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400", category: "Creatine", description: "Pure micronized creatine monohydrate for increased strength, power output, and muscle mass."},
      {id: 5, name: "ON Gold Standard Whey 2lbs", price: 3200, image: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=400", category: "Whey Protein", description: "The world's best-selling whey protein powder with 24g protein per serving and minimal carbs."},
      {id: 6, name: "Redcon Total War (Preworkout)", price: 1800, image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400", category: "PreWorkouts", description: "All-in-one pre-workout with enhanced energy blend, focus matrix, and powerful pumps."},
      {id: 7, name: "Muscleblaze Wrathx 20 Servings", price: 1100, image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400", category: "PreWorkouts", description: "Extreme energy pre-workout supplement with beta-alanine for enhanced performance."},
      {id: 8, name: "Dymatize Elite 5lbs", price: 8500, image: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=400", category: "Whey Protein", description: "Fast-digesting whey protein isolate with 25g protein and 5.5g BCAAs per serving."}
    ];

    const categories = [
      {name: "Whey Protein Concentrate", desc: "Muscle growth and recovery", image: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=400"},
      {name: "Whey Protein Isolate", desc: "Fast absorbing lean protein", image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400"},
      {name: "Creatine", desc: "Strength and power boost", image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400"},
      {name: "L-Carnitine", desc: "Fat burning energy support", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400"},
      {name: "Fish Oil", desc: "Heart and joint health", image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=400"},
      {name: "Multivitamins", desc: "Daily essential nutrients", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400"},
      {name: "PreWorkouts", desc: "Energy focus performance boost", image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400"},
      {name: "Glutamine", desc: "Muscle recovery immune support", image: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=400"},
      {name: "Testoterene", desc: "Supports natural hormone levels", image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400"},
      {name: "EAA/BCAA", desc: "Muscle repair and endurance", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400"},
      {name: "Peanut Butter", desc: "Healthy fats protein source", image: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=400"},
      {name: "Mass Gainers", desc: "Weight and muscle gain", image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400"},
      {name: "Carbs Blend", desc: "Instant energy fuel source", image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400"},
      {name: "Arginine", desc: "Blood flow muscle pump", image: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=400"},
      {name: "ZMA", desc: "Sleep recovery hormone support", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400"},
      {name: "Muscle Gain Tablets", desc: "Supports lean muscle growth", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400"},
      {name: "Ashwangandha", desc: "Stress relief strength support", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400"},
      {name: "Collagen", desc: "Skin joints tissue support", image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=400"},
      {name: "Protein Bars", desc: "Convenient high protein snack", image: "https://images.unsplash.com/photo-1587334207976-c8c76c14e3e2?w=400"}
    ];

    const brands = [
      {name: "Optimum Nutrition", image: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=200"},
      {name: "Labrada", image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=200"},
      {name: "Muscletech", image: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=200"},
      {name: "Muscleblaze", image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=200"},
      {name: "Healthfarm", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=200"},
      {name: "Fast&Up", image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=200"},
      {name: "1UP", image: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=200"},
      {name: "Isopure", image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=200"},
      {name: "Raw Nutrition", image: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=200"},
      {name: "QNT", image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=200"},
      {name: "BPI", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=200"},
      {name: "Ronnie Coleman", image: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=200"},
      {name: "GNC", image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=200"},
      {name: "One Science", image: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=200"},
      {name: "Avvatar", image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=200"},
      {name: "Redcon", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=200"},
      {name: "Prosupps", image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=200"},
      {name: "Ultimate Nutrition", image: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=200"},
      {name: "Dymatize", image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=200"},
      {name: "Myogenetix", image: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=200"},
      {name: "Mutant", image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=200"},
      {name: "Myfitness", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=200"},
      {name: "Nutrex", image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=200"},
      {name: "Genetic Nutrition", image: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=200"},
      {name: "Rule1", image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=200"},
      {name: "Asitis", image: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=200"},
      {name: "PHD", image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=200"},
      {name: "Bodyfirst Nutrition", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=200"},
      {name: "Ritebite", image: "https://images.unsplash.com/photo-1587334207976-c8c76c14e3e2?w=200"},
      {name: "Exalt", image: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=200"},
      {name: "William Bonac", image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=200"},
      {name: "PVL", image: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=200"},
      {name: "Kapiva", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=200"},
      {name: "Xtend", image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=200"},
      {name: "Scitron", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=200"},
      {name: "Wellversed", image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=200"}
    ];

    // CART
    
    let currentProduct = null;
    let detailQuantity = 1;

    // UPDATE CART COUNT
    function updateCartCount() {
      const count = cart.reduce((sum, item) => sum + item.quantity, 0);
      document.getElementById('cartCount').textContent = count;
      const mobileCartCount = document.getElementById('mobileCartCount');
      if (mobileCartCount) {
        mobileCartCount.textContent = count;
      }
    }

    // MOBILE MENU FUNCTIONS
    function toggleMobileMenu() {
      const mobileNav = document.getElementById('mobileNav');
      const overlay = document.getElementById('mobileNavOverlay');
      const burger = document.getElementById('burgerMenu');
      
      mobileNav.classList.toggle('active');
      overlay.classList.toggle('active');
      burger.classList.toggle('active');
      
      // Prevent body scroll when menu is open
      if (mobileNav.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }

    function closeMobileMenu() {
      const mobileNav = document.getElementById('mobileNav');
      const overlay = document.getElementById('mobileNavOverlay');
      const burger = document.getElementById('burgerMenu');
      
      mobileNav.classList.remove('active');
      overlay.classList.remove('active');
      burger.classList.remove('active');
      document.body.style.overflow = '';
    }

    // RENDER PRODUCTS
    function renderProducts() {
      const container = document.getElementById('bestSellers');
      container.innerHTML = products.map(p => `
        <div class="card">
          <img src="${p.image}" alt="${p.name}">
          <h3>${p.name}</h3>
          <p class="price">₹${p.price.toLocaleString()}</p>
          <div style="margin-top: 20px;">
            <a href="#" class="card-button" onclick="viewDetail(${p.id}); return false;">View Details</a>
          </div>
        </div>
      `).join('');
    }

    // RENDER CATEGORIES
    function renderCategories() {
      const container = document.getElementById('categoriesScroll');
      container.innerHTML = categories.map(c => `
        <div class="scroll-card">
          <img src="${c.image}" alt="${c.name}">
          <div style="height: 110px;">
            <h3>${c.name}</h3>
            <p>${c.desc}</p>
          </div>
          <div style="margin-top: 20px;">
            <a href="nutritioncategorymain.html?category=${encodeURIComponent(c.name)}" class="card-button">View More</a>
          </div>
        </div>
      `).join('');
    }

    // RENDER SEASON BESTSELLERS
    function renderSeasonBestsellers() {
      const container = document.getElementById('seasonBestsellers');
      container.innerHTML = products.slice(0, 6).map(p => `
        <div class="card swiper-slide">
          <div class="card-image">
            <img src="${p.image}" alt="${p.name}" />
            <div class="card-tag">${p.category}</div>
          </div>
          <div class="card-content">
            <h3 class="card-title">${p.name}</h3>
            <p class="card-text">${p.description}</p>
            <div class="card-footer">
              <div class="card-profile">
                <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=100" alt="User" />
                <div class="card-profile-info">
                  <span class="card-profile-name">₹${p.price.toLocaleString()}</span>
                  <span class="card-profile-role">${p.category}</span>
                </div>
              </div>
              <a href="#" class="card-button" onclick="viewDetail(${p.id}); return false;">View More</a>
            </div>
          </div>
        </div>
      `).join('');
    }

    // RENDER BRANDS
    function renderBrands() {
      const container = document.getElementById('slider');
      container.innerHTML = brands.map((b) => `
        <div class="brand-item">
          <a href="">
            <img src="${b.image}">
          </a>
          <p>${b.name}</p>
        </div>
      `).join('');
    }

    // PAGE NAVIGATION
    function showPage(pageName) {
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      if (pageName === 'home') {
        document.getElementById('homePage').classList.add('active');
      } else if (pageName === 'detail') {
        document.getElementById('detailPage').classList.add('active');
      } else if (pageName === 'cart') {
        document.getElementById('cartPage').classList.add('active');
        renderCartPage();
      } else if (pageName === 'orders') {
        document.getElementById('ordersPage').classList.add('active');
        renderOrderHistory();
      }
      window.scrollTo({top: 0, behavior: 'smooth'});
    }

    function scrollToSection(id) {
      showPage('home');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({behavior: 'smooth', block: 'start'});
        }
      }, 100);
      document.getElementById("hell").style.display = block;
    }

    // VIEW PRODUCT DETAIL
    function viewDetail(productId) {
      currentProduct = products.find(p => p.id === productId);
      if (!currentProduct) return;
      
      document.getElementById('detailImage').src = currentProduct.image;
      document.getElementById('detailName').textContent = currentProduct.name;
      document.getElementById('detailPrice').textContent = '₹' + currentProduct.price.toLocaleString();
      document.getElementById('detailCategory').textContent = currentProduct.category;
      document.getElementById('detailDescription').textContent = currentProduct.description;
      detailQuantity = 1;
      document.getElementById('detailQuantity').textContent = detailQuantity;
      
      showPage('detail');
    }

    // CHANGE QUANTITY IN DETAIL PAGE
    function changeDetailQuantity(delta) {
      detailQuantity = Math.max(1, detailQuantity + delta);
      document.getElementById('detailQuantity').textContent = detailQuantity;
    }

    // ADD TO CART FROM DETAIL PAGE
    function addToCartFromDetail() {
      if (!currentProduct) return;
      
      const existingItem = cart.find(item => item.id === currentProduct.id);
      if (existingItem) {
        existingItem.quantity += detailQuantity;
      } else {
        cart.push({...currentProduct, quantity: detailQuantity});
      }
      
      localStorage.setItem('nutritionxp_cart', JSON.stringify(cart));
      updateCartCount();
      showPage('cart');
    }

    // RENDER CART PAGE
    function renderCartPage() {
      const container = document.getElementById('cartPageContent');
      
      if (cart.length === 0) {
        container.innerHTML = `
          <div class="empty-cart-page">
            <i class="fas fa-shopping-cart"></i>
            <h3>Your cart is empty</h3>
            <p>Add some amazing products to get started!</p>
            <button class="continue-shopping-btn" onclick="showPage('home')">Continue Shopping</button>
          </div>
        `;
        return;
      }

      const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      
      container.innerHTML = `
        <div class="cart-items-list">
          ${cart.map((item, index) => `
            <div class="cart-page-item">
              <img src="${item.image}" alt="${item.name}">
              <div class="cart-page-item-info">
                <h3>${item.name}</h3>
                <p>${item.category}</p>
                <div class="item-price">₹${item.price.toLocaleString()}</div>
                <div class="quantity-selector">
                  <button onclick="updateCartQuantity(${index}, -1)">-</button>
                  <span>${item.quantity}</span>
                  <button onclick="updateCartQuantity(${index}, 1)">+</button>
                </div>
              </div>
              <div class="cart-page-controls">
                <div style="font-size:20px;font-weight:700;color:#FC9145;">₹${(item.price * item.quantity).toLocaleString()}</div>
                <button class="card-button" onclick="removeFromCart(${index})" style="background:#ff4444;">
                  <i class="fas fa-trash"></i> Remove
                </button>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="cart-summary">
          <h3>Order Summary</h3>
          <p>Total Items: ${cart.reduce((sum, item) => sum + item.quantity, 0)}</p>
          <div class="total-amount">₹${total.toLocaleString()}</div>
          <button class="checkout-page-btn" onclick="checkout()">
            <i class="fas fa-lock"></i> Proceed to Checkout
          </button>
        </div>
      `;
    }

    // UPDATE CART QUANTITY
    function updateCartQuantity(index, delta) {
      cart[index].quantity = Math.max(1, cart[index].quantity + delta);
      localStorage.setItem('nutritionxp_cart', JSON.stringify(cart));
      updateCartCount();
      renderCartPage();
    }

    // REMOVE FROM CART
    function removeFromCart(index) {
      cart.splice(index, 1);
      localStorage.setItem('nutritionxp_cart', JSON.stringify(cart));
      updateCartCount();
      renderCartPage();
    }

    // CHECKOUT
    function checkout() {
      if (cart.length === 0) return;
      
      // Create order object
      const order = {
        orderNumber: 'ORD' + Date.now(),
        date: new Date().toLocaleString(),
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        status: 'Pending'
      };
      
      // Save to order history
      let orderHistory = JSON.parse(localStorage.getItem('nutritionxp_orders')) || [];
      orderHistory.unshift(order);
      localStorage.setItem('nutritionxp_orders', JSON.stringify(orderHistory));
      
      // Send email
      sendOrderEmail(order);
      
      // Clear cart
      cart = [];
      localStorage.setItem('nutritionxp_cart', JSON.stringify(cart));
      updateCartCount();
      
      // Show notification
      showNotification();
    }

    // SEND ORDER EMAIL
    function sendOrderEmail(order) {
      // Create email content
      let itemsList = order.items.map(item => 
        `${item.name} - Qty: ${item.quantity} - ₹${(item.price * item.quantity).toLocaleString()}`
      ).join('\n');
      
      let emailBody = `
New Order Received!
==================

Order Number: ${order.orderNumber}
Order Date: ${order.date}

ORDER DETAILS:
--------------
${itemsList}

TOTAL AMOUNT: ₹${order.total.toLocaleString()}

Customer will be contacted soon for confirmation.
      `;

      // Using EmailJS (Free service)
      // Note: You need to set up EmailJS account and get your credentials
      // For now, we'll use a simple mailto fallback
      
      const mailtoLink = `mailto:asb.asb.asbgfd@gmail.com?subject=New Order - ${order.orderNumber}&body=${encodeURIComponent(emailBody)}`;
      
      // Try to send via EmailJS first (if configured)
      if (typeof emailjs !== 'undefined') {
        emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
          to_email: 'asb.asb.asbgfd@gmail.com',
          order_number: order.orderNumber,
          order_date: order.date,
          order_items: itemsList,
          order_total: '₹' + order.total.toLocaleString()
        }).then(
          function(response) {
            console.log('Email sent successfully!', response);
          },
          function(error) {
            console.log('Email failed, opening mailto...', error);
            window.open(mailtoLink, '_blank');
          }
        );
      } else {
        // Fallback to mailto
        window.open(mailtoLink, '_blank');
      }
    }

    // SHOW NOTIFICATION
    function showNotification() {
      document.getElementById('notificationOverlay').classList.add('show');
      document.getElementById('notificationPopup').classList.add('show');
    }

    // CLOSE NOTIFICATION
    function closeNotification() {
      document.getElementById('notificationOverlay').classList.remove('show');
      document.getElementById('notificationPopup').classList.remove('show');
      showPage('orders');
    }

    // RENDER ORDER HISTORY
    function renderOrderHistory() {
      const container = document.getElementById('orderHistoryContent');
      let orderHistory = JSON.parse(localStorage.getItem('nutritionxp_orders')) || [];
      
      if (orderHistory.length === 0) {
        container.innerHTML = `
          <div class="empty-order-history">
            <i class="fas fa-receipt"></i>
            <h3>No orders yet</h3>
            <p>Your order history will appear here once you place your first order.</p>
            <button class="continue-shopping-btn" onclick="showPage('home')">Start Shopping</button>
          </div>
        `;
        return;
      }

      container.innerHTML = orderHistory.map(order => `
        <div class="order-card">
          <div class="order-header">
            <div>
              <div class="order-number">${order.orderNumber}</div>
              <div class="order-date">${order.date}</div>
            </div>
            <div class="order-status">${order.status}</div>
          </div>
          <div class="order-items">
            ${order.items.map(item => `
              <div class="order-item-row">
                <img src="${item.image}" alt="${item.name}">
                <div>
                  <div class="order-item-name">${item.name}</div>
                  <div class="order-item-quantity">Quantity: ${item.quantity}</div>
                </div>
                <div class="order-item-price">₹${item.price.toLocaleString()}</div>
                <div class="order-item-price">₹${(item.price * item.quantity).toLocaleString()}</div>
              </div>
            `).join('')}
          </div>
          <div class="order-total">
            <span class="order-total-label">Total Amount:</span>
            <span class="order-total-amount">₹${order.total.toLocaleString()}</span>
          </div>
        </div>
      `).join('');
    }

    // BRAND SLIDER DRAG - ORIGINAL
    const slider = document.getElementById("slider");
    let isDown = false;
    let startX;
    let scrollLeft;

    slider.addEventListener("mousedown", (e) => {
      isDown = true;
      slider.classList.add("active");
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener("mouseleave", () => {
      isDown = false;
    });

    slider.addEventListener("mouseup", () => {
      isDown = false;
    });

    slider.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 2;
      slider.scrollLeft = scrollLeft - walk;
    });

    // INITIALIZE SWIPER - ORIGINAL
    new Swiper(".wrapper", {
      loop: true,
      spaceBetween: 30,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
        dynamicBullets: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      breakpoints: {
        0: {slidesPerView: 1},
        768: {slidesPerView: 2},
        1024: {slidesPerView: 3},
      },
    });

    // INITIALIZE
    window.addEventListener('DOMContentLoaded', () => {
      renderProducts();
      renderCategories();
      renderSeasonBestsellers();
      renderBrands();
      updateCartCount();
      
      // Close notification on overlay click
      document.getElementById('notificationOverlay').addEventListener('click', closeNotification);
    });
