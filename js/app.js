const products = [
    {
        id: 1,
        title: "ثوب يافا الملكي المطرز",
        price: 135,
        oldPrice: 170,
        stars: 5,
        reviewsCount: 34,
        desc: "ثوب فاخر يدمج بين عراقة التطريز الفلاحي الفلسطيني والقصة العصرية الكاجوال الفخمة بألوان زاهية ونسيج ملكي.",
        mainImg: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&q=80",
        subImages: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&q=80"],
        sizes: ["S", "M", "L", "XL"],
        comments: ["تطريز غاية في الدقة وفخامة واضحة!", "الخامة ممتازة ومريح جداً في اللبس."]
    },
    {
        id: 2,
        title: "عباءة الكرم الخليلي التراثية",
        price: 95,
        oldPrice: 125,
        stars: 4.5,
        reviewsCount: 28,
        desc: "عباءة فضفاضة مستوحاة من التراث الخليلي العريق بنقوش هندسية ساحرة وقماش كتان ممتاز يناسب إطلالتك الفاخرة.",
        mainImg: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500&q=80",
        subImages: ["https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500&q=80"],
        sizes: ["M", "L", "XL", "XXL"],
        comments: ["ألوان متناسقة جداً والتقفيل ملكي فعلاً.", "توصيل سريع للغاية."]
    },
    {
        id: 3,
        title: "شال وتين الكتان المطرز يدوياً",
        price: 50,
        oldPrice: null,
        stars: 5,
        reviewsCount: 56,
        desc: "شال كتان خالص مشغول يدوياً بأنامل فلسطينية مبدعة ليضفي لمسة تراثية دافئة وفخمة على أي إطلالة يومية.",
        mainImg: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500&q=80",
        subImages: ["https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500&q=80"],
        sizes: ["Free Size"],
        comments: ["أجمل هدية ممكن تتقدم، فخامة مطلقة!"]
    },
    {
        id: 4,
        title: "فستان غزة الملكي الحريري",
        price: 210,
        oldPrice: 265,
        stars: 5,
        reviewsCount: 43,
        desc: "فستان حرير ناعم ومطرز بالكامل بأبهى نقوش السرو والورد التراثية، صمم خصيصاً لمن تعشق الاختلاف التام.",
        mainImg: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500&q=80",
        subImages: ["https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500&q=80"],
        sizes: ["S", "M", "L"],
        comments: ["القطعة عبارة عن لوحة فنية ساحرة."]
    },
    {
        id: 5,
        title: "سترة الكوفية الكاجوال الفخمة",
        price: 75,
        oldPrice: 95,
        stars: 4.8,
        reviewsCount: 19,
        desc: "سترة عصرية فريدة مزينة بنقوش الكوفية الفلسطينية على الياقة والأكمام لتمنحك إطلالة شبابية تعبق بالهوية والأصالة.",
        mainImg: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80",
        subImages: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80"],
        sizes: ["S", "M", "L", "XL"],
        comments: ["تصميم مبتكر جداً وخامة دافئة وممتازة."]
    },
    {
        id: 6,
        title: "ثوب بئر السبع الفلاحي الفاخر",
        price: 160,
        oldPrice: 200,
        stars: 5,
        reviewsCount: 22,
        desc: "ثوب تراثي غني بتطريز الكروس الدقيق الممتد على كامل الصدر والظهر، يجسد الهوية البدوية بأبهى حللها المعاصرة.",
        mainImg: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=500&q=80",
        subImages: ["https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=500&q=80"],
        sizes: ["M", "L", "XL"],
        comments: ["فخامة لا توصف، التطريز كثيف ومتقن جداً."]
    },
    {
        id: 7,
        title: "عباءة القدس الأرجوانية",
        price: 115,
        oldPrice: null,
        stars: 4.9,
        reviewsCount: 31,
        desc: "عباءة مخملية ناعمة باللون الأرجواني الملكي، مطرزة بخيوط القصب الذهبية بنقوش مستوحاة من قبة الصخرة المشرفة.",
        mainImg: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&q=80",
        subImages: ["https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&q=80"],
        sizes: ["M", "L", "XL", "XXL"],
        comments: ["إطلالة ملكية بامتياز، شكراً وتين بوتيك."]
    },
    {
        id: 8,
        title: "فستان بيسان الصيفي المطرز",
        price: 89,
        oldPrice: 110,
        stars: 4.7,
        reviewsCount: 15,
        desc: "فستان قطني خفيف بتطريز ناعم على الصدر والخصر، مثالي للأيام الصيفية الحارة مع الحفاظ على الأناقة التراثية الساحرة.",
        mainImg: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&q=80",
        subImages: ["https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&q=80"],
        sizes: ["S", "M", "L"],
        comments: ["مريح جداً والألوان مبهجة للغاية ومتناسقة."]
    },
    {
        id: 9,
        title: "وشاح الجليل التراثي الفخم",
        price: 38,
        oldPrice: 50,
        stars: 5,
        reviewsCount: 40,
        desc: "وشاح فاخر مصنوع من الصوف الناعم ومزين بنقوش شمال فلسطين التقليدية، يمنحك الدفء والوجاهة في آن واحد.",
        mainImg: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&q=80",
        subImages: ["https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&q=80"],
        sizes: ["Free Size"],
        comments: ["القطعة المفضلة لدي في الشتاء، رائعة جداً."]
    },
    {
        id: 10,
        title: "ثوب رام الله الأبيض المعاصر",
        price: 145,
        oldPrice: 185,
        stars: 4.9,
        reviewsCount: 26,
        desc: "ثوب أبيض فاخر من الكتان الملكي المشغول باللون الأحمر الخمري، صمم ليجمع بين الإطلالة العصرية والروح الفلسطينية الأصيلة.",
        mainImg: "https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=500&q=80",
        subImages: ["https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=500&q=80"],
        sizes: ["S", "M", "L", "XL"],
        comments: ["قمة في النظافة والترتيب والتطريز يجنن!"]
    },
    {
        id: 11,
        title: "عباءة صفد الحريرية الفاخرة",
        price: 130,
        oldPrice: null,
        stars: 5,
        reviewsCount: 17,
        desc: "عباءة من الحرير المغسول الفاخر، مزينة بتطريز خفيف وناعم على الأكمام مستوحى من أزهار ووديان مدينة صفد الخلابة.",
        mainImg: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80",
        subImages: ["https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80"],
        sizes: ["M", "L", "XL"],
        comments: ["اللون والخامة خيال، وتناسب المناسبات الراقية جداً."]
    },
    {
        id: 12,
        title: "تنورة وتين المطرزة الحديثة",
        price: 65,
        oldPrice: 80,
        stars: 4.6,
        reviewsCount: 21,
        desc: "تنورة كاجوال عصرية بقصة واسعة ومطرزة بالكامل من الأسفل بنقوش السرو الفلسطينية الأصيلة لتلائم تنسيقاتكِ اليومية.",
        mainImg: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500&q=80",
        subImages: ["https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500&q=80"],
        sizes: ["S", "M", "L", "XL"],
        comments: ["مبتكرة جداً وعملية والكل يسألني عنها."]
    }
];

let cart = JSON.parse(localStorage.getItem("wateen_cart")) || [];
let favorites = JSON.parse(localStorage.getItem("wateen_favs")) || [];
let currentProductId = null;
let currentSelectedSize = "";
let currentModalQty = 1;
let isVIPActive = false;
let isDiscountApplied = false;

document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    renderProducts();
    updateCartBadge();
    setTimeout(() => {
        openMegaPromoModal();
    }, 1200);
});

function initTheme() {
    if (localStorage.getItem("theme") === "light") {
        document.documentElement.classList.remove("dark");
    } else {
        document.documentElement.classList.add("dark");
    }
}

function toggleDarkMode() {
    if (document.documentElement.classList.contains("dark")) {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
    } else {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
    }
}
function renderProducts() {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;
    grid.innerHTML = "";
    
    products.forEach(product => {
        const isFav = favorites.includes(product.id);
        const favIconClass = isFav ? "fa-solid fa-heart text-red-500" : "fa-regular fa-heart";
        
        const card = document.createElement("div");
        card.className = "bg-white dark:bg-luxury-cardDark rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-800 transition-all duration-300 flex flex-col justify-between group glass-hover bg-white dark:bg-luxury-cardDark";
        card.innerHTML = `
            <div class="relative overflow-hidden bg-gray-50 dark:bg-gray-900/50 flex items-center justify-center p-4 h-64 cursor-pointer" onclick="openProductModal(${product.id})">
                <img src="${product.mainImg}" alt="${product.title}" class="max-h-56 object-contain transition-transform duration-500 group-hover:scale-105 rounded-xl">
                ${product.oldPrice ? `<span class="absolute top-3 right-3 bg-red-600 text-white font-bold text-[10px] px-2.5 py-1 rounded-full shadow-sm">خصم</span>` : ''}
                <button onclick="event.stopPropagation(); toggleFavorite(${product.id})" class="absolute top-3 left-3 w-9 h-9 bg-white/80 dark:bg-luxury-dark/80 backdrop-blur-sm rounded-xl flex items-center justify-center text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-500 transition-all shadow border border-transparent glass-hover">
                    <i class="${favIconClass} text-sm"></i>
                </button>
            </div>
            <div class="p-5 flex-1 flex flex-col justify-between">
                <div>
                    <h4 class="font-bold text-base text-slate-800 dark:text-white mb-2 cursor-pointer hover:text-gold-500 transition-colors" onclick="openProductModal(${product.id})">${product.title}</h4>
                    <div class="flex items-center gap-1 mb-3">
                        <div class="text-amber-500 text-xs flex gap-0.5">
                            ${Array.from({length: Math.floor(product.stars)}, () => `<i class="fa-solid fa-star"></i>`).join('')}
                            ${product.stars % 1 !== 0 ? `<i class="fa-solid fa-star-half-stroke"></i>` : ''}
                        </div>
                        <span class="text-[10px] text-gray-400">(${product.reviewsCount})</span>
                    </div>
                </div>
                <div class="flex items-center justify-between mt-2 pt-3 border-t border-gray-100 dark:border-gray-800">
                    <div class="flex flex-col">
                        <span class="font-bold text-lg text-gold-500">$${product.price.toFixed(2)}</span>
                        ${product.oldPrice ? `<span class="text-xs line-through text-red-500">$${product.oldPrice.toFixed(2)}</span>` : ''}
                    </div>
                    <button onclick="openProductModal(${product.id})" class="bg-gray-100 dark:bg-gray-900 text-luxury-dark dark:text-gold-500 hover:bg-gold-500 hover:text-luxury-dark dark:hover:bg-gold-500 dark:hover:text-luxury-dark w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-sm border border-transparent glass-hover">
                        <i class="fa-solid fa-arrow-left text-sm"></i>
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function showSection(sectionId) {
    document.querySelectorAll(".page-section").forEach(s => s.classList.add("hidden"));
    const activeSection = document.getElementById(sectionId);
    if (activeSection) activeSection.classList.remove("hidden");
    
    window.scrollTo({top: 0, behavior: 'smooth'});
    
    if (sectionId === 'page-checkout') {
        renderCartItems();
        calculateCartTotal();
    }
}

function toggleFavorite(id) {
    const index = favorites.indexOf(id);
    if (index === -1) {
        favorites.push(id);
    } else {
        favorites.splice(index, 1);
    }
    localStorage.setItem("wateen_favs", JSON.stringify(favorites));
    renderProducts();
    renderFavoritesList();
}
function openProductModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    currentProductId = id;
    currentSelectedSize = product.sizes[0] || "";
    currentModalQty = 1;
    
    document.getElementById("modalTitle").innerText = product.title;
    document.getElementById("modalDesc").innerText = product.desc;
    document.getElementById("modalPrice").innerText = `$${product.price.toFixed(2)}`;
    
    const oldPriceEl = document.getElementById("modalOldPrice");
    if (product.oldPrice) {
        oldPriceEl.innerText = `$${product.oldPrice.toFixed(2)}`;
        oldPriceEl.classList.remove("hidden");
    } else {
        oldPriceEl.classList.add("hidden");
    }
    
    document.getElementById("modalMainImg").src = product.mainImg;
    document.getElementById("modalReviewsCount").innerText = `(${product.reviewsCount} مراجعة)`;
    document.getElementById("modalQtyVal").innerText = currentModalQty;
    
    const starsContainer = document.getElementById("modalStars");
    starsContainer.innerHTML = Array.from({length: Math.floor(product.stars)}, () => `<i class="fa-solid fa-star"></i>`).join('') + (product.stars % 1 !== 0 ? `<i class="fa-solid fa-star-half-stroke"></i>` : '');
    
    const subsContainer = document.getElementById("modalSubImages");
    subsContainer.innerHTML = "";
    product.subImages.forEach(imgUrl => {
        const subImg = document.createElement("img");
        subImg.src = imgUrl;
        subImg.className = "w-14 h-14 object-contain rounded-xl border border-gray-200 dark:border-gray-700 cursor-pointer hover:border-gold-500 transition-colors bg-white p-1 glass-hover";
        subImg.onclick = () => { document.getElementById("modalMainImg").src = imgUrl; };
        subsContainer.appendChild(subImg);
    });
    
    const sizesContainer = document.getElementById("sizesContainer");
    sizesContainer.innerHTML = "";
    product.sizes.forEach(size => {
        const btn = document.createElement("button");
        btn.innerText = size;
        btn.className = `px-4 py-2 text-xs font-bold rounded-xl border transition-all glass-hover ${size === currentSelectedSize ? 'bg-gold-500 text-luxury-dark border-transparent shadow shadow-gold-500/30' : 'border-gray-200 dark:border-gray-700 hover:border-gold-500'}`;
        btn.onclick = () => {
            currentSelectedSize = size;
            openProductModal(id);
        };
        sizesContainer.appendChild(btn);
    });
    
    renderCommentsList(product.comments);
    renderRelatedProducts(product.id);
    
    const modal = document.getElementById("productModal");
    modal.classList.remove("pointer-events-none", "opacity-0");
    document.getElementById("modalContainer").classList.remove("scale-95");
}

function closeProductModal() {
    const modal = document.getElementById("productModal");
    modal.classList.add("pointer-events-none", "opacity-0");
}

function alterModalQty(amount) {
    currentModalQty = Math.max(1, currentModalQty + amount);
    document.getElementById("modalQtyVal").innerText = currentModalQty;
}

function renderCommentsList(comments) {
    const container = document.getElementById("commentsContainer");
    container.innerHTML = "";
    comments.forEach(c => {
        const item = document.createElement("div");
        item.className = "bg-gray-50 dark:bg-gray-900/40 p-2.5 rounded-xl border border-gray-100 dark:border-gray-800/60 leading-relaxed text-gray-600 dark:text-gray-300 shadow-sm";
        item.innerText = c;
        container.appendChild(item);
    });
}

function addNewComment() {
    const input = document.getElementById("newCommentInput");
    if (!input || !input.value.trim() || !currentProductId) return;
    
    const product = products.find(p => p.id === currentProductId);
    if (product) {
        product.comments.push(input.value.trim());
        product.reviewsCount += 1;
        document.getElementById("modalReviewsCount").innerText = `(${product.reviewsCount} مراجعة)`;
        renderCommentsList(product.comments);
        input.value = "";
    }
}
function renderRelatedProducts(currentId) {
    const container = document.getElementById("relatedProductsContainer");
    container.innerHTML = "";
    const related = products.filter(p => p.id !== currentId).slice(0, 3);
    
    related.forEach(p => {
        const div = document.createElement("div");
        div.className = "bg-gray-50 dark:bg-gray-900/30 p-2 rounded-xl border border-gray-100 dark:border-gray-800 flex flex-col items-center text-center cursor-pointer hover:border-gold-500/50 transition-all glass-hover";
        div.onclick = () => openProductModal(p.id);
        div.innerHTML = `
            <img src="${p.mainImg}" alt="${p.title}" class="h-14 object-contain mb-1 rounded-lg">
            <span class="text-[10px] font-medium block truncate w-full dark:text-gray-300">${p.title}</span>
        `;
        container.appendChild(div);
    });
}

function addCurrentToCart() {
    if (!currentProductId) return;
    const product = products.find(p => p.id === currentProductId);
    if (!product) return;
    
    const existing = cart.find(item => item.id === currentProductId && item.size === currentSelectedSize);
    if (existing) {
        existing.qty += currentModalQty;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            img: product.mainImg,
            size: currentSelectedSize,
            qty: currentModalQty
        });
    }
    
    localStorage.setItem("wateen_cart", JSON.stringify(cart));
    updateCartBadge();
    closeProductModal();
    
    if (cart.length === 1) {
        document.getElementById("promoActivationArea").classList.remove("hidden");
    }
}

function updateCartBadge() {
    const badge = document.getElementById("cartCountBadge");
    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    if (totalQty > 0) {
        badge.innerText = totalQty;
        badge.classList.remove("scale-0");
        badge.classList.add("scale-100");
    } else {
        badge.classList.remove("scale-100");
        badge.classList.add("scale-0");
    }
}

function renderCartItems() {
    const container = document.getElementById("checkoutCartItems");
    if (!container) return;
    container.innerHTML = "";
    
    if (cart.length === 0) {
        container.innerHTML = `<div class="p-8 text-center text-sm text-gray-400">حقيبة المشتريات فارغة تماماً حالياً.</div>`;
        return;
    }
    
    cart.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = "py-4 flex items-center justify-between gap-4 text-sm";
        row.innerHTML = `
            <div class="flex items-center gap-4">
                <img src="${item.img}" alt="${item.title}" class="w-16 h-16 object-contain rounded-xl bg-gray-50 dark:bg-gray-900/60 p-1 border dark:border-gray-800">
                <div>
                    <h5 class="font-bold dark:text-white">${item.title}</h5>
                    <span class="text-xs text-gray-400 block mt-1">المقاس: <span class="text-gold-500 font-bold">${item.size}</span></span>
                </div>
            </div>
            <div class="flex items-center gap-6">
                <div class="flex items-center border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-gray-50 dark:bg-gray-900/50 glass-hover">
                    <button onclick="alterCartItemQty(${idx}, -1)" class="px-2.5 py-1 hover:bg-gray-200 dark:hover:bg-gray-800 font-bold transition-colors">-</button>
                    <span class="px-3 font-bold text-xs select-none">${item.qty}</span>
                    <button onclick="alterCartItemQty(${idx}, 1)" class="px-2.5 py-1 hover:bg-gray-200 dark:hover:bg-gray-800 font-bold transition-colors">+</button>
                </div>
                <span class="font-bold text-slate-800 dark:text-white w-20 text-left">$${(item.price * item.qty).toFixed(2)}</span>
            </div>
        `;
        container.appendChild(row);
    });
}

function alterCartItemQty(index, amount) {
    cart[index].qty += amount;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    localStorage.setItem("wateen_cart", JSON.stringify(cart));
    updateCartBadge();
    renderCartItems();
    calculateCartTotal();
}

function calculateCartTotal() {
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    document.getElementById("sumSubtotal").innerText = `$${subtotal.toFixed(2)}`;
    
    let delivery = 5.00;
    const country = document.getElementById("custCountry").value;
    if (country === "Egypt") delivery = 15.00;
    if (country === "Jordan") delivery = 12.00;
    
    if (subtotal > 200) {
        delivery = 0.00;
    }
    document.getElementById("sumDelivery").innerText = `$${delivery.toFixed(2)}`;
    
    let discount = 0;
    if (isDiscountApplied) {
        discount = subtotal * 0.20;
        document.getElementById("sumDiscount").innerText = `-$${discount.toFixed(2)}`;
        document.getElementById("discountRow").classList.remove("hidden");
    } else {
        document.getElementById("discountRow").classList.add("hidden");
    }
    
    let vipDiscount = 0;
    if (isVIPActive) {
        vipDiscount = (subtotal - discount) * 0.05;
        document.getElementById("sumVip").innerText = `-$${vipDiscount.toFixed(2)}`;
        document.getElementById("vipDiscountRow").classList.remove("hidden");
    } else {
        document.getElementById("vipDiscountRow").classList.add("hidden");
    }
    
    const total = Math.max(0, subtotal + delivery - discount - vipDiscount);
    document.getElementById("sumTotal").innerText = `$${total.toFixed(2)}`;
}

function applyManualDiscount() {
    isDiscountApplied = true;
    calculateCartTotal();
    document.getElementById("promoActivationArea").classList.add("hidden");
}

function toggleVIPStatus() {
    isVIPActive = !isVIPActive;
    const badge = document.getElementById("vipBadge");
    if (isVIPActive) {
        badge.innerText = "نشط";
        badge.className = "bg-white text-emerald-600 font-bold text-xs px-3 py-1 rounded-full shadow";
    } else {
        badge.innerText = "تفعيل";
        badge.className = "bg-white text-amber-600 font-bold text-xs px-3 py-1 rounded-full shadow";
    }
    calculateCartTotal();
}

function handleCustomerTypeChange(type) {
    if (type === 'old') {
        document.getElementById("custName").value = "رغد إياد الأخرس";
        document.getElementById("custEmail").value = "raghad412102@gmail.com";
        document.getElementById("custPhone1").value = "0595178488";
        document.getElementById("custPhone2").value = "0595000000";
        document.getElementById("custCountry").value = "Palestine";
        document.getElementById("custAddress").value = "فلسطين، غزة";
        calculateCartTotal();
    } else {
        document.getElementById("custName").value = "";
        document.getElementById("custEmail").value = "";
        document.getElementById("custPhone1").value = "";
        document.getElementById("custPhone2").value = "";
        document.getElementById("custAddress").value = "";
    }
}

function processFinalOrder() {
    const name = document.getElementById("custName").value.trim();
    if (!name || cart.length === 0) {
        alert("يرجى ملء البيانات وإضافة منتجات للحقيبة أولاً.");
        return;
    }
    alert(`شكراً لكِ ${name}! تم تسجيل طلبك الفخم بنجاح لعام 2026. جاري طباعة الفاتورة الفاخرة...`);
    cart = [];
    localStorage.removeItem("wateen_cart");
    updateCartBadge();
    showSection("page-main");
}

function openFavoritesModal() {
    renderFavoritesList();
    const modal = document.getElementById("favoritesModal");
    modal.classList.remove("pointer-events-none", "opacity-0");
    document.getElementById("favContainer").classList.remove("scale-95");
}

function closeFavoritesModal() {
    const modal = document.getElementById("favoritesModal");
    modal.classList.add("pointer-events-none", "opacity-0");
}

function renderFavoritesList() {
    const list = document.getElementById("favModalList");
    if (!list) return;
    list.innerHTML = "";
    
    if (favorites.length === 0) {
        list.innerHTML = `<div class="p-6 text-center text-sm text-gray-400">قائمة الأمنيات خالية حالياً.</div>`;
        return;
    }
    
    favorites.forEach(id => {
        const p = products.find(prod => prod.id === id);
        if (!p) return;
        
        const div = document.createElement("div");
        div.className = "flex items-center justify-between gap-4 border-b border-gray-50 dark:border-gray-800 pb-3 text-sm";
        div.innerHTML = `
            <div class="flex items-center gap-3">
                <img src="${p.mainImg}" alt="${p.title}" class="w-12 h-12 object-contain rounded-xl bg-gray-50 dark:bg-gray-900/50 p-1">
                <span class="font-bold dark:text-white">${p.title}</span>
            </div>
            <button onclick="toggleFavorite(${p.id})" class="text-red-500 hover:text-red-700 text-xs px-2.5 py-1.5 bg-red-50 dark:bg-red-950/30 rounded-lg border border-transparent glass-hover transition-colors"><i class="fa-solid fa-trash-can"></i></button>
        `;
        list.appendChild(div);
    });
}

function openMegaPromoModal() {
    const modal = document.getElementById("megaPromoModal");
    if (!modal) return;
    modal.classList.remove("pointer-events-none", "opacity-0");
    document.getElementById("megaPromoContainer").classList.remove("scale-90");
}

function closeMegaPromoModal() {
    const modal = document.getElementById("megaPromoModal");
    if (!modal) return;
    modal.classList.add("pointer-events-none", "opacity-0");
}