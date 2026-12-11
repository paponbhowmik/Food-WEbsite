/* =========================================================
   CRAVE — SHARED WEBSITE LOGIC
========================================================= */
const $ = (selector, scope=document) => scope.querySelector(selector);
const $$ = (selector, scope=document) => [...scope.querySelectorAll(selector)];
const money = value => `${siteConfig.currency}${Number(value).toLocaleString("en-BD")}`;
const CART_KEY = "crave_cart";
const ORDER_KEY = "crave_orders";

function getCart(){try{return JSON.parse(localStorage.getItem(CART_KEY))||[]}catch{return []}}
function saveCart(cart){localStorage.setItem(CART_KEY,JSON.stringify(cart));updateCartBadge()}
function findFood(id){return foods.find(food=>food.id===id)}
function addToCart(id){
 const food=findFood(id);if(!food)return;
 const cart=getCart();const item=cart.find(x=>x.id===id);
 if(item)item.quantity+=1;else cart.push({id,quantity:1});
 saveCart(cart);showToast(`${food.name} added to your cart`);bumpBadge();
}
function changeQuantity(id,delta){
 const cart=getCart();const item=cart.find(x=>x.id===id);if(!item)return;
 item.quantity+=delta;saveCart(cart.filter(x=>x.quantity>0));
 if(location.pathname.endsWith("cart.html"))renderCart();
}
function removeFromCart(id){saveCart(getCart().filter(x=>x.id!==id));renderCart();showToast("Item removed from cart")}
function cartCount(){return getCart().reduce((sum,item)=>sum+item.quantity,0)}
function updateCartBadge(){
 $$(".cart-badge").forEach(b=>{b.textContent=cartCount();b.style.display=cartCount()?"grid":"none"})
}
function bumpBadge(){$$(".cart-badge").forEach(b=>{b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump")})}
function showToast(message, title="Successfully completed"){
 let holder=$(".toast-container");
 if(!holder){holder=document.createElement("div");holder.className="toast-container";holder.setAttribute("aria-live","polite");holder.setAttribute("aria-atomic","true");document.body.append(holder)}
 const toast=document.createElement("div");
 toast.className="toast";
 toast.innerHTML=`<span class="toast-icon"><i class="fa-solid fa-check"></i></span><span class="toast-copy"><strong></strong><span></span></span>`;
 $(".toast-copy strong",toast).textContent=title;
 $(".toast-copy span",toast).textContent=message;
 holder.append(toast);
 const closeTimer=setTimeout(()=>{toast.classList.add("hide");setTimeout(()=>toast.remove(),350)},4500);
 toast.addEventListener("click",()=>{clearTimeout(closeTimer);toast.classList.add("hide");setTimeout(()=>toast.remove(),350)});
}
function restaurantById(id){return restaurants.find(r=>r.id===id)}
function foodCard(food){
 const tagClass=food.tag==="Veg"?"veg":"";
 return `<article class="food-card reveal">
 <div class="food-image-wrap"><img class="food-image" src="${food.image}" alt="${food.name}" loading="lazy"><span class="food-badge ${tagClass}">${food.tag}</span></div>
 <div class="food-info"><h3>${food.name}</h3><p class="food-description">${food.description}</p>
 <div class="food-meta"><span class="rating">★ ${food.rating}</span><span>${food.category}</span></div>
 <div class="food-bottom"><span class="food-price">${money(food.price)}</span><button class="add-cart-btn" aria-label="Add ${food.name} to cart" data-add="${food.id}"><i class="fa-solid fa-plus"></i></button></div></div></article>`;
}
function restaurantCard(r){
 return `<article class="restaurant-card reveal"><a href="restaurant.html?id=${encodeURIComponent(r.id)}"><div class="restaurant-cover"><img src="${r.cover}" alt="${r.name}" loading="lazy"><span class="restaurant-open">● Open now</span></div></a><div class="restaurant-info"><a href="restaurant.html?id=${encodeURIComponent(r.id)}"><h3>${r.name}</h3></a><p>${r.cuisine}</p><div class="restaurant-meta"><span class="rating">★ ${r.rating}</span><span><i class="fa-regular fa-clock"></i> ${r.deliveryTime}</span><span>Delivery ${money(r.deliveryFee)}</span></div></div></article>`;
}
function renderShared(){
 const nav=$(".navbar");if(nav)nav.innerHTML=`<div class="container nav-container"><a class="logo" href="index.html">Crave<span>.</span></a><nav class="nav-links" id="navLinks" aria-label="Main navigation"><a href="index.html">Home</a><a href="restaurants.html">Restaurants</a><a href="menu.html">Menu</a><a href="gallery.html">Gallery</a><a href="about.html">About</a><a href="contact.html">Contact</a></nav><div class="nav-actions"><button class="nav-icon" id="themeToggle" aria-label="Toggle dark mode"><i class="fa-solid fa-moon"></i></button><a class="nav-icon cart-link" href="cart.html" aria-label="Shopping cart"><i class="fa-solid fa-bag-shopping"></i><span class="cart-badge">0</span></a><button class="menu-toggle" id="menuToggle" aria-label="Open navigation"><i class="fa-solid fa-bars"></i></button></div></div>`;
 const footer=$(".footer");if(footer)footer.innerHTML=`<div class="container"><div class="footer-grid"><div><a class="footer-logo" href="index.html">Crave<span>.</span></a><p>Good food brings people together. Discover favourite restaurants and enjoy delicious meals delivered to your door.</p><div class="footer-social"><a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a><a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a><a href="#" aria-label="Twitter"><i class="fa-brands fa-x-twitter"></i></a></div></div><div><h4>Explore</h4><div class="footer-links"><a href="restaurants.html">Restaurants</a><a href="menu.html">Our Menu</a><a href="gallery.html">Food Gallery</a><a href="about.html">About Us</a></div></div><div><h4>Helpful Links</h4><div class="footer-links"><a href="contact.html">Contact</a><a href="cart.html">My Cart</a><a href="about.html">Our Story</a><a href="index.html#how-it-works">How It Works</a></div></div><div><h4>Get in touch</h4><p><i class="fa-solid fa-location-dot"></i> ${siteConfig.address}</p><p><i class="fa-solid fa-phone"></i> ${siteConfig.supportPhone}</p><p><i class="fa-solid fa-envelope"></i> ${siteConfig.supportEmail}</p></div></div><div class="footer-bottom"><p>© ${new Date().getFullYear()} Crave Food. University Web Design Project.</p><p>Made with <span style="color:#ff5a1f">♥</span> for food lovers.</p></div></div>`;
 const topbar=$(".topbar");if(topbar)topbar.innerHTML=`<div class="container"><p><i class="fa-solid fa-truck-fast"></i> Free delivery on orders over ${money(siteConfig.freeDeliveryMinimum)}</p><a href="menu.html">Explore today's menu <i class="fa-solid fa-arrow-right"></i></a></div>`;
 const loader=$(".food-loader");if(loader){const start=Date.now();window.addEventListener("load",()=>setTimeout(()=>loader.classList.add("hide"),Math.max(0,1500-(Date.now()-start))))}
 const current=location.pathname.split("/").pop()||"index.html";$$(".nav-links a").forEach(a=>{if(a.getAttribute("href")===current)a.classList.add("active")});
 updateCartBadge();
 const savedTheme=localStorage.getItem("crave_theme");if(savedTheme==="dark")document.body.classList.add("dark-mode");
 $("#themeToggle")?.addEventListener("click",()=>{document.body.classList.toggle("dark-mode");localStorage.setItem("crave_theme",document.body.classList.contains("dark-mode")?"dark":"light")});
 $("#menuToggle")?.addEventListener("click",()=>$("#navLinks")?.classList.toggle("open"));
 document.addEventListener("click",e=>{const nav=$("#navLinks");if(nav&&!e.target.closest(".navbar"))nav.classList.remove("open")});
}
function initCommon(){
 document.body.classList.add("page-enter");
 document.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]");if(add)addToCart(add.dataset.add);
  const quick=e.target.closest("[data-quick]");if(quick)openQuickView(quick.dataset.quick);
  const ripple=e.target.closest(".btn");if(ripple){const s=document.createElement("span");s.className="ripple";const rect=ripple.getBoundingClientRect();const size=Math.max(rect.width,rect.height);s.style.width=s.style.height=size+"px";s.style.left=(e.clientX-rect.left-size/2)+"px";s.style.top=(e.clientY-rect.top-size/2)+"px";ripple.append(s);setTimeout(()=>s.remove(),650)}
 });
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
 $$(".reveal").forEach(el=>observer.observe(el));
 const back=document.createElement("button");back.className="back-to-top";back.setAttribute("aria-label","Back to top");back.innerHTML='<i class="fa-solid fa-arrow-up"></i>';document.body.append(back);
 window.addEventListener("scroll",()=>{$(".navbar")?.classList.toggle("scrolled",scrollY>10);back.classList.toggle("show",scrollY>400)});
 back.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
 
}
function openQuickView(id){
 const food=findFood(id);if(!food)return;let modal=$("#quickModal");
 if(!modal){modal=document.createElement("div");modal.id="quickModal";modal.className="modal";modal.innerHTML='<div class="modal-content"><button class="modal-close" aria-label="Close"><i class="fa-solid fa-xmark"></i></button><div class="quick-view-grid" id="quickViewBody"></div></div>';document.body.append(modal)}
 $("#quickViewBody").innerHTML=`<img src="${food.image}" alt="${food.name}"><div><span class="eyebrow">${food.category} · ${food.tag}</span><h2>${food.name}</h2><p>${food.description}</p><p class="rating">★ ${food.rating} / 5</p><h3 class="food-price">${money(food.price)}</h3><br><button class="btn btn-primary" data-add="${food.id}"><i class="fa-solid fa-bag-shopping"></i> Add to cart</button></div>`;
 modal.classList.add("active");document.body.classList.add("no-scroll");
 modal.querySelector(".modal-close").onclick=()=>{modal.classList.remove("active");document.body.classList.remove("no-scroll")};
 modal.onclick=e=>{if(e.target===modal){modal.classList.remove("active");document.body.classList.remove("no-scroll")}};
}
function renderCart(){
 const target=$("#cartItems");if(!target)return;const cart=getCart();
 if(!cart.length){target.innerHTML=`<div class="empty-state"><i class="fa-solid fa-basket-shopping"></i><h3>Your cart is empty</h3><p>Looks like you haven't added anything delicious yet.</p><br><a class="btn btn-primary" href="menu.html">Explore Menu</a></div>`;$("#cartSubtotal").textContent=money(0);$("#cartDelivery").textContent=money(0);$("#cartTax").textContent=money(0);$("#cartTotal").textContent=money(0);$("#checkoutForm")?.classList.add("hidden");return}
 $("#checkoutForm")?.classList.remove("hidden");
 target.innerHTML=cart.map(item=>{const f=findFood(item.id);if(!f)return "";return `<div class="cart-item"><img src="${f.image}" alt="${f.name}"><div><h4>${f.name}</h4><span class="cart-item-price">${money(f.price)}</span><div class="quantity-control"><button data-qty="${f.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button data-qty="${f.id}" data-delta="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove="${f.id}" aria-label="Remove ${f.name}"><i class="fa-solid fa-trash"></i></button></div>`}).join("");
 const subtotal=cart.reduce((sum,item)=>sum+(findFood(item.id)?.price||0)*item.quantity,0);
 const delivery=subtotal>=siteConfig.freeDeliveryMinimum?0:siteConfig.deliveryFee;
 const tax=Math.round(subtotal*siteConfig.taxRate);const total=subtotal+delivery+tax;
 $("#cartSubtotal").textContent=money(subtotal);$("#cartDelivery").textContent=delivery?money(delivery):"FREE";$("#cartTax").textContent=money(tax);$("#cartTotal").textContent=money(total);
}
function initCartPage(){
 renderCart();
 $("#cartItems")?.addEventListener("click",e=>{const q=e.target.closest("[data-qty]");const r=e.target.closest("[data-remove]");if(q)changeQuantity(q.dataset.qty,Number(q.dataset.delta));if(r)removeFromCart(r.dataset.remove)});
 $("#checkoutForm")?.addEventListener("submit",e=>{
  e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;
  const cart=getCart();if(!cart.length){showToast("Your cart is empty");return}
  const subtotal=cart.reduce((s,i)=>s+(findFood(i.id)?.price||0)*i.quantity,0);const delivery=subtotal>=siteConfig.freeDeliveryMinimum?0:siteConfig.deliveryFee;const tax=Math.round(subtotal*siteConfig.taxRate);
  const order={id:"CRV-"+Date.now().toString().slice(-8),date:new Date().toISOString(),customer:{name:$("#customerName").value.trim(),phone:$("#customerPhone").value.trim(),address:$("#customerAddress").value.trim(),payment:form.payment.value},items:cart.map(i=>({...i,food:findFood(i.id)})),subtotal,delivery,tax,total:subtotal+delivery+tax};
  const orders=JSON.parse(localStorage.getItem(ORDER_KEY)||"[]");orders.push(order);localStorage.setItem(ORDER_KEY,JSON.stringify(orders));localStorage.setItem("crave_last_order",JSON.stringify(order));saveCart([]);location.href="order-success.html";
 });
}
function initSuccessPage(){
 const order=JSON.parse(localStorage.getItem("crave_last_order")||"null");
 const box=$("#successDetails");if(!box)return;
 if(!order){box.innerHTML='<p>No recent order was found. <a class="primary" href="menu.html">Browse the menu</a>.</p>';return}
 box.innerHTML=`<div class="order-id">Order ID: ${order.id}</div><p>Thank you, ${order.customer.name}! Your order total is <strong>${money(order.total)}</strong>.</p><p style="margin-top:8px">Payment: ${order.customer.payment}</p><p style="margin-top:8px">Delivery address: ${order.customer.address}</p>`;
}
function initHome(){
 const popular=$("#popularFoods");if(popular)popular.innerHTML=foods.filter(f=>f.popular).slice(0,8).map(foodCard).join("");
 const featured=$("#featuredRestaurants");if(featured)featured.innerHTML=restaurants.filter(r=>r.featured).map(restaurantCard).join("");
 const cat=$("#homeCategories");if(cat)cat.innerHTML=categories.slice(1,9).map(c=>`<a class="category-item" href="menu.html?category=${encodeURIComponent(c.id)}"><div class="category-icon">${c.icon}</div><h4>${c.name}</h4></a>`).join("");
 let index=0;const renderTestimonial=()=>{const t=testimonials[index];const el=$("#testimonialContent");if(el)el.innerHTML=`<div class="testimonial-stars">★★★★★</div><p class="testimonial-text">“${t.text}”</p><div class="testimonial-person"><img src="${t.image}" alt="${t.name}"><div><strong>${t.name}</strong><span>${t.role}</span></div></div>`};
 renderTestimonial();$("#testimonialPrev")?.addEventListener("click",()=>{index=(index+testimonials.length-1)%testimonials.length;renderTestimonial()});$("#testimonialNext")?.addEventListener("click",()=>{index=(index+1)%testimonials.length;renderTestimonial()});
 const counters=$$(".counter-number");const counterObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const el=entry.target,target=Number(el.dataset.count);let n=0;const step=Math.max(1,Math.ceil(target/60));const timer=setInterval(()=>{n=Math.min(target,n+step);el.textContent=n.toLocaleString();if(n>=target)clearInterval(timer)},25);counterObserver.unobserve(el)}}));counters.forEach(c=>counterObserver.observe(c));
 $("#newsletterForm")?.addEventListener("submit",e=>{e.preventDefault();if(e.currentTarget.reportValidity()){showToast("You are now on the Crave update list.","Subscription confirmed");e.currentTarget.reset()}});
}
function initRestaurantsPage(){
 const grid=$("#restaurantGrid");if(!grid)return;let cuisine="all",query="";
 const render=()=>{const list=restaurants.filter(r=>(cuisine==="all"||r.cuisine.toLowerCase().includes(cuisine))&&(r.name+" "+r.cuisine).toLowerCase().includes(query));grid.innerHTML=list.length?list.map(restaurantCard).join():'<div class="no-results"><i class="fa-solid fa-store-slash"></i><h3>No restaurants found</h3><p>Try another search or cuisine.</p></div>'};
 $("#restaurantSearch")?.addEventListener("input",e=>{query=e.target.value.toLowerCase();render()});
 $("#cuisineFilters")?.addEventListener("click",e=>{const b=e.target.closest("[data-cuisine]");if(!b)return;cuisine=b.dataset.cuisine;$$(".filter-btn",$("#cuisineFilters")).forEach(x=>x.classList.toggle("active",x===b));render()});render();
}
function initRestaurantPage(){
 const params=new URLSearchParams(location.search);const r=restaurantById(params.get("id"))||restaurants[0];const hero=$("#restaurantHero");if(!hero)return;
 hero.style.backgroundImage=`linear-gradient(transparent,rgba(0,0,0,.85)),url("${r.cover}")`;
 const coverCheck=new Image();
 coverCheck.onerror=()=>{hero.style.backgroundImage='linear-gradient(transparent,rgba(0,0,0,.85)),url("images/food-fallback.svg")'};
 coverCheck.src=r.cover;
 $("#restaurantHeroContent").innerHTML=`<span class="eyebrow" style="color:#ffc107">${r.cuisine}</span><h1>${r.name}</h1><p>${r.description}</p><div class="restaurant-details"><span>★ ${r.rating} rating</span><span><i class="fa-regular fa-clock"></i> ${r.deliveryTime}</span><span>Delivery ${money(r.deliveryFee)}</span></div>`;
 let cat="all";const grid=$("#restaurantMenu");const render=()=>{const list=foods.filter(f=>f.restaurantId===r.id&&(cat==="all"||f.category===cat));grid.innerHTML=list.map(foodCard).join()};
 const cats=[...new Set(foods.filter(f=>f.restaurantId===r.id).map(f=>f.category))];$("#restaurantCategories").innerHTML=[{id:"all",name:"All items"},...cats.map(c=>({id:c,name:c}))].map(c=>`<button class="filter-btn ${c.id===cat?"active":""}" data-r-cat="${c.id}">${c.name}</button>`).join("");
 $("#restaurantCategories").addEventListener("click",e=>{const b=e.target.closest("[data-r-cat]");if(!b)return;cat=b.dataset.rCat;$$(".filter-btn",$("#restaurantCategories")).forEach(x=>x.classList.toggle("active",x===b));render()});render();
}
function initMenuPage(){
 const grid=$("#menuGrid");if(!grid)return;let category=new URLSearchParams(location.search).get("category")||"all",query="",sort="default";
 const render=()=>{let list=foods.filter(f=>(category==="all"||f.category===category||(category==="Vegetarian"&&f.tag==="Veg"))&&(f.name+" "+f.description+" "+f.restaurantId).toLowerCase().includes(query));if(sort==="price-low")list.sort((a,b)=>a.price-b.price);if(sort==="price-high")list.sort((a,b)=>b.price-a.price);if(sort==="rating")list.sort((a,b)=>b.rating-a.rating);grid.innerHTML=list.length?list.map(f=>foodCard(f).replace('</article>',`<div style="padding:0 16px 14px"><button class="btn btn-outline btn-small" data-quick="${f.id}">Quick View</button></div></article>`)).join():'<div class="no-results"><i class="fa-solid fa-magnifying-glass"></i><h3>No foods found</h3><p>Try another keyword or category.</p></div>'};
 $("#menuSearch")?.addEventListener("input",e=>{query=e.target.value.toLowerCase();render()});$("#menuSort")?.addEventListener("change",e=>{sort=e.target.value;render()});
 const filter=$("#menuCategories");if(filter){filter.innerHTML=categories.map(c=>`<button class="filter-btn ${c.id===category?"active":""}" data-category="${c.id}">${c.name}</button>`).join("");filter.addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;category=b.dataset.category;$$(".filter-btn",filter).forEach(x=>x.classList.toggle("active",x===b));render()})}render();
}
function initGalleryPage(){
 const grid=$("#galleryGrid");if(!grid)return;let category="all",index=0;let list=[...galleryImages];
 const render=()=>{list=galleryImages.filter(x=>category==="all"||x.category===category);grid.innerHTML=list.map((x,i)=>`<div class="gallery-item" data-gallery="${i}"><img src="${x.image}" alt="${x.title}" loading="lazy"><div class="gallery-overlay"><span>${x.title}</span><i class="fa-solid fa-expand"></i></div></div>`).join("")};
 const filter=$("#galleryCategories");filter.innerHTML=["all",...new Set(galleryImages.map(x=>x.category))].map(c=>`<button class="filter-btn ${c==="all"?"active":""}" data-gallery-cat="${c}">${c==="all"?"All":c}</button>`).join("");
 filter.addEventListener("click",e=>{const b=e.target.closest("[data-gallery-cat]");if(!b)return;category=b.dataset.galleryCat;$$(".filter-btn",filter).forEach(x=>x.classList.toggle("active",x===b));render()});
 const lb=$("#lightbox"),lbImg=$("#lightboxImage");const open=i=>{index=i;lbImg.src=list[index].image;lbImg.alt=list[index].title;lb.classList.add("active");document.body.classList.add("no-scroll")};const close=()=>{lb.classList.remove("active");document.body.classList.remove("no-scroll")};const move=d=>{index=(index+d+list.length)%list.length;lbImg.src=list[index].image;lbImg.alt=list[index].title};
 grid.addEventListener("click",e=>{const item=e.target.closest("[data-gallery]");if(item)open(Number(item.dataset.gallery))});$("#lightboxClose").onclick=close;$("#lightboxPrev").onclick=()=>move(-1);$("#lightboxNext").onclick=()=>move(1);lb.addEventListener("click",e=>{if(e.target===lb)close()});document.addEventListener("keydown",e=>{if(!lb.classList.contains("active"))return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")move(-1);if(e.key==="ArrowRight")move(1)});render();
}
function initContactPage(){
 $("#contactForm")?.addEventListener("submit",e=>{e.preventDefault();if(e.currentTarget.reportValidity()){showToast("Your message has been received. We will get back to you soon.","Message sent successfully");e.currentTarget.reset()}});
}
/* Every remote image has a local fallback, including images rendered after page load. */
document.addEventListener("error",event=>{
 const img=event.target;
 if(!(img instanceof HTMLImageElement)||img.dataset.fallbackApplied)return;
 img.dataset.fallbackApplied="1";
 img.classList.add("image-fallback");
 img.src="images/food-fallback.svg";
},true);

document.addEventListener("DOMContentLoaded",()=>{renderShared();initCommon();initHome();initRestaurantsPage();initRestaurantPage();initMenuPage();initGalleryPage();initCartPage();initSuccessPage();initContactPage()});
