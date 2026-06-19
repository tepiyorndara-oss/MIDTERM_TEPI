document.addEventListener("DOMContentLoaded", function () {
    
    // === 1. DAY/NIGHT MODE SYSTEM ===
    const themeToggleBtn = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");
    const currentTheme = localStorage.getItem("theme");

    
    if (currentTheme === "dark") {
        document.body.setAttribute("data-theme", "dark");
        if (themeIcon) {
            themeIcon.classList.replace("bi-moon-stars", "bi-sun");
        }
    }

    // ដំណើរការនៅពេលចុចលើប៊ូតុង Day/Night Mode
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function () {
            let theme = "light";
            
            if (document.body.getAttribute("data-theme") !== "dark") {
                document.body.setAttribute("data-theme", "dark");
                if (themeIcon) {
                    themeIcon.classList.replace("bi-moon-stars", "bi-sun");
                }
                theme = "dark";
            } else {
                document.body.removeAttribute("data-theme");
                if (themeIcon) {
                    themeIcon.classList.replace("bi-sun", "bi-moon-stars");
                }
            }
            
            // រក្សាទុកជម្រើសក្នុង LocalStorage
            localStorage.setItem("theme", theme);
        });
    }

    
    // === 2. PRODUCT FILTERING SYSTEM ===
    const filterButtons = document.querySelectorAll(".filter-btn");
    const productItems = document.querySelectorAll(".product-item");

    filterButtons.forEach(button => {
        button.addEventListener("click", function () {
            // ដក Class active ពីប៊ូតុងទាំងអស់
            filterButtons.forEach(btn => btn.classList.remove("active"));
            this.classList.add("active");

            const filterValue = this.getAttribute("data-filter");

            productItems.forEach(item => {
                if (filterValue === "all" || item.getAttribute("data-category") === filterValue) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });


    // === 3. DYNAMIC SHOPPING CART SYSTEM ===
    let cart = [];
    const cartCountElement = document.getElementById("cart-count");
    const cartItemsContainer = document.getElementById("cart-items-container");
    const cartTotalPrice = document.getElementById("cart-total-price");
    const toast = document.getElementById("toast");
    const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");

    addToCartButtons.forEach(button => {
        button.addEventListener("click", function () {
            const id = this.getAttribute("data-id");
            const name = this.getAttribute("data-name");
            const price = parseFloat(this.getAttribute("data-price"));

            // ពិនិត្យមើលថាតើមានទំនិញនេះក្នុងកន្ត្រកហើយឬនៅ
            const existingItem = cart.find(item => item.id === id);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ id, name, price, quantity: 1 });
            }

            updateCartUI();
            showToast();
        });
    });

    function updateCartUI() {
    
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartCountElement) {
            cartCountElement.innerText = totalItems;
        }

        // បង្ហាញទំនិញនៅក្នុង Modal
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `<p class="text-muted text-center my-4">Your beauty ritual cart is currently empty.</p>`;
            cartTotalPrice.innerText = "$0.00";
            return;
        }

        let cartHTML = `<div class="list-group list-group-flush">`;
        let totalCost = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            totalCost += itemTotal;
            cartHTML += `
                <div class="list-group-item d-flex justify-content-between align-items-center px-0 py-3 bg-transparent cart-item-row" data-id="${item.id}" style="color: inherit;">
                    <div>
                        <h6 class="mb-0 fw-bold small">${item.name}</h6>
                        <small class="text-muted">$${item.price.toFixed(2)} x ${item.quantity}</small>
                    </div>
                    <div class="d-flex align-items-center gap-3">
                        <span class="fw-bold small">$${itemTotal.toFixed(2)}</span>
                        <button class="btn btn-sm rounded-circle border border-secondary-subtle remove-cart-item-btn" 
                                style="width: 26px; height: 26px; padding: 0; display: flex; align-items: center; justify-content: center; opacity: 0.6; font-size: 10px;">
                            ✕
                        </button>
                    </div>
                </div>
            `;
        });

        cartHTML += `</div>`;
        cartItemsContainer.innerHTML = cartHTML;
        cartTotalPrice.innerText = `$${totalCost.toFixed(2)}`;

        //ចុចលើប៊ូតុង (✕) ដើម្បីលុបផលិតផលចេញពី Cart ឱ្យដើរពិតប្រាកដ
        document.querySelectorAll(".remove-cart-item-btn").forEach(btn => {
            btn.addEventListener("click", function () {
                const productId = this.closest(".cart-item-row").getAttribute("data-id");
                cart = cart.filter(item => item.id !== productId);
                updateCartUI(); 
            });
        });
    }

    function showToast() {
        if (toast) {
            toast.classList.remove("d-none");
            setTimeout(() => {
                toast.classList.add("d-none");
            }, 2500);
        }
    }
    
    // Checkout simulation
    const checkoutBtn = document.getElementById("checkout-btn");
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", function() {
            if(cart.length > 0) {
                alert("Thank you for your elegant order! Your premium routine package will arrive within 30-45 mins inside Phnom Penh.");
                cart = [];
                updateCartUI();
                
                const cartModalElement = document.getElementById('CartModal');
                if (cartModalElement) {
                    const modalInstance = bootstrap.Modal.getOrCreateInstance(cartModalElement);
                    if (modalInstance) {
                        modalInstance.hide();
                    }
                }
            } else {
                alert("Your cart is empty! Please add skincare items first.");
            }
        });
    }


// ==========================================================================
    //WISHLIST SYSTEM (heart button & OFFCANVAS) 
    // ======================================================================
    const favCountSpan = document.getElementById("fav-count");
    const favContainer = document.getElementById("fav-items-container");
    const addToFavButtons = document.querySelectorAll(".add-to-fav-btn");
    
    // ១. ទាញយកទិន្នន័យពី LocalStorage
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    function updateWishlistUI() {
        if (favCountSpan) {
            favCountSpan.textContent = wishlist.length; 
        }

        if (!favContainer) return;

        if (wishlist.length === 0) {
            favContainer.innerHTML = `<p class="text-muted text-center my-4">Your favorite products will appear here. Start adding to your wishlist!</p>`;
            return;
        }

        let favHTML = `<div class="wishlist-group">`;
        wishlist.forEach(item => {
            favHTML += `
                <div class="fav-item d-flex align-items-center gap-3 mb-3 pb-3 border-bottom" data-id="${item.id}" style="color: inherit;">
                  <div class="fav-img-box bg-light rounded" style="width: 60px; height: 60px; overflow:hidden; flex-shrink: 0;">
                    <img src="${item.img || './img/image/cleacing faom.jpg'}" alt="${item.name}" style="width:100%; height:100%; object-fit:cover;">
                  </div>
                  <div class="fav-details flex-grow-1">
                    <h6 class="mb-0 fw-bold small">${item.name}</h6>
                    <span class="text-muted small">$${item.price ? parseFloat(item.price).toFixed(2) : '0.00'}</span>
                  </div>
                  <button class="btn btn-dark btn-sm rounded-0 fav-add-to-cart-btn" 
                          data-id="${item.id}" 
                          data-name="${item.name}" 
                          data-price="${item.price}"
                          data-img="${item.img || './img/image/cleacing faom.jpg'}"> 
                    <i class="bi bi-plus-lg"></i>
                  </button>
                  <button class="btn btn-sm text-muted border-0 remove-fav-item-btn">✕</button>
                </div>
            `;
        });
        favHTML += `</div>`;
        favContainer.innerHTML = favHTML;
    }

    // ២. Event Delegation ចាប់ការចុចក្នុង Wishlist Container 
    if (favContainer) {
        favContainer.addEventListener("click", function (e) {
            
            const addBtn = e.target.closest(".fav-add-to-cart-btn");
            if (addBtn) {
                const id = addBtn.getAttribute("data-id");
                const name = addBtn.getAttribute("data-name");
                const price = parseFloat(addBtn.getAttribute("data-price"));
                const img = addBtn.getAttribute("data-img");

                if (!id || !name || isNaN(price)) return; 

                const existingItem = cart.find(item => item.id === id);
                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cart.push({ id, name, price, img, quantity: 1 });
                }

                updateCartUI();
                showToast();
            }

          // Offcanvas Wishlist
            const removeBtn = e.target.closest(".remove-fav-item-btn");
            if (removeBtn) {
                const favItem = removeBtn.closest(".fav-item");
                if (favItem) {
                    const productId = favItem.getAttribute("data-id");
                    
                    wishlist = wishlist.filter(prod => prod.id !== productId);
                    localStorage.setItem("wishlist", JSON.stringify(wishlist));
                    
                    const cardBtn = document.querySelector(`.add-to-fav-btn[data-id="${productId}"] i`);
                    if (cardBtn) {
                        cardBtn.classList.replace("bi-heart-fill", "bi-heart");
                    }
                    
                    updateWishlistUI();
                }
            }
        });
    }

    // ៣. ចាប់ព្រឹត្តិការណ៍ចុចលើប៊ូតុងបេះដូងតាមកាតផលិតផល
    addToFavButtons.forEach(button => {
        const id = button.getAttribute("data-id");
        
        const isExist = wishlist.some(item => item.id === id);
        if (isExist) {
            const icon = button.querySelector("i");
            if (icon) icon.classList.replace("bi-heart", "bi-heart-fill");
        }

        button.addEventListener("click", function (e) {
            e.preventDefault();
            const productId = this.getAttribute("data-id");
            const productName = this.getAttribute("data-name");
            const productPrice = this.getAttribute("data-price");
            const productImg = this.getAttribute("data-img");
            const icon = this.querySelector("i");

            const index = wishlist.findIndex(item => item.id === productId);

            if (index === -1) {
                wishlist.push({ id: productId, name: productName, price: productPrice, img: productImg });
                if (icon) icon.classList.replace("bi-heart", "bi-heart-fill");
            } else {
                wishlist.splice(index, 1);
                if (icon) icon.classList.replace("bi-heart-fill", "bi-heart");
            }

            localStorage.setItem("wishlist", JSON.stringify(wishlist));
            updateWishlistUI();
        });
    });
    updateWishlistUI();


    // === JAVASCRIPT AUTHENTICATION MODAL FIX ===
    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault(); 
            
            alert("Sign In Successful! Welcome back to AURA SKIN.");
            
            const signInModalElement = document.getElementById('SignInModal');
            if (signInModalElement) {
                const modalInstance = bootstrap.Modal.getOrCreateInstance(signInModalElement);
                if (modalInstance) {
                    modalInstance.hide();
                }
            }
            loginForm.reset();
        });
    }
});

