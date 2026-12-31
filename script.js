
const categories = [
  {id:"household",name:"Household & Kitchen",eyebrow:"HOME ESSENTIALS",img:"https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=85"},
  {id:"beauty",name:"Makeup & Beauty",eyebrow:"BEAUTY FAVOURITES",img:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85"},
  {id:"jewellery",name:"Jewellery & Accessories",eyebrow:"LITTLE DETAILS",img:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85"},
  {id:"cleaning",name:"Cleaning Items",eyebrow:"FRESH & TIDY",img:"https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=900&q=85"},
  {id:"gifts",name:"Gifts & Decor",eyebrow:"THOUGHTFUL FINDS",img:"https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=85"},
  {id:"snacks",name:"Snacks & Candies",eyebrow:"SWEET TREATS",img:"https://images.unsplash.com/photo-1581798459219-318e76aecc7b?auto=format&fit=crop&w=900&q=85"}
];

const products = [
  ["j1","Gold-tone earrings","EARRINGS","jewellery","https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=85"],
  ["j2","Delicate rings","RINGS","jewellery","https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=85"],
  ["j3","Layered necklace","NECKLACES","jewellery","https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=85"],
  ["j4","Everyday accessories","ACCESSORIES","jewellery","https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=700&q=85"],

  ["b1","Volume mascara","EYE MAKEUP","beauty","https://images.unsplash.com/photo-1631214540242-9c0f9e3f8e9d?auto=format&fit=crop&w=700&q=85"],
  ["b2","Everyday lipsticks","LIP COLOUR","beauty","https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=85"],
  ["b3","Eyeshadow palette","EYESHADOW","beauty","https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=700&q=85"],
  ["b4","Beauty blender set","BEAUTY TOOLS","beauty","https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=85"],

  ["c1","Multipurpose cleaner","CLEANING LIQUID","cleaning","https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=700&q=85"],
  ["c2","Laundry detergent","LAUNDRY CARE","cleaning","https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=700&q=85"],
  ["c3","Dishwashing liquid","DISH CARE","cleaning","https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=700&q=85"],
  ["c4","Cleaning sponges & brushes","CLEANING TOOLS","cleaning","https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=700&q=85"],

  ["g1","Gift boxes","GIFTING","gifts","https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=85"],
  ["g2","Cute soft toys","TOYS & PLUSH","gifts","https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=700&q=85"],
  ["g3","Decorative candles","HOME DECOR","gifts","https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85"],
  ["g4","Decor accents","DECORATIVE FINDS","gifts","https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=700&q=85"],

  ["s1","Chocolate treats","CHOCOLATES","snacks","https://images.unsplash.com/photo-1548907040-4d42a8c3b2f2?auto=format&fit=crop&w=700&q=85"],
  ["s2","Assorted candies","CANDIES","snacks","https://images.unsplash.com/photo-1581798459219-318e76aecc7b?auto=format&fit=crop&w=700&q=85"],
  ["s3","Crisps & savoury snacks","SNACKS","snacks","https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=700&q=85"],
  ["s4","Biscuits & cookies","BISCUITS","snacks","https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=85"],

  ["h1","Kitchen utensil set","KITCHEN","household","https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=85"],
  ["h2","Storage containers","STORAGE","household","https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=700&q=85"],
  ["h3","Mugs & drinkware","HOME ESSENTIALS","household","https://images.unsplash.com/photo-1514228742587-6b1558f0f1e4?auto=format&fit=crop&w=700&q=85"],
  ["h4","Organisers & baskets","ORGANISATION","household","https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=700&q=85"]
].map(([id,name,tag,category,img])=>({id,name,tag,category,img}));

const categoryGrid=document.getElementById("categoryGrid");
const productGrid=document.getElementById("productGrid");
const cart=new Map();
const saved=new Set();

let activeFilter="all";
let searchTerm="";

const categoryNames=Object.fromEntries(categories.map(c=>[c.id,c.name]));

function renderCategories(){
 categoryGrid.innerHTML=categories.map(c=>`
  <button class="category-card" data-category="${c.id}" aria-label="Explore ${c.name}">
   <img src="${c.img}" alt="${c.name}" loading="lazy">
   <span class="category-label">
    <span><small>${c.eyebrow}</small><b>${c.name}</b></span>
    <i>↗</i>
   </span>
  </button>
 `).join("");
}

function renderProducts(){
 let list=products.filter(p=>
  (activeFilter==="all"||p.category===activeFilter)&&
  (`${p.name} ${p.tag} ${categoryNames[p.category]}`).toLowerCase().includes(searchTerm)
 );

 if(document.getElementById("sortSelect").value==="az"){
  list.sort((a,b)=>a.name.localeCompare(b.name));
 }

 document.getElementById("resultSummary").textContent=
  searchTerm
   ? `${list.length} result(s) for “${searchTerm}”`
   : activeFilter==="all"
    ? "Lovely finds, all in one place."
    : categoryNames[activeFilter];

 productGrid.innerHTML=list.length
  ? list.map(p=>`
   <article class="product-card">
    <div class="product-photo">
     <img src="${p.img}" alt="${p.name}" loading="lazy">
     <button class="heart ${saved.has(p.id)?"saved":""}" data-save="${p.id}" aria-label="Save ${p.name}">
      ${saved.has(p.id)?"♥":"♡"}
     </button>
    </div>
    <div class="product-info">
     <small>${p.tag}</small>
     <h3>${p.name}</h3>
     <div class="product-bottom">
      <span>Ask in store for details</span>
      <button class="add-btn" data-add="${p.id}">＋ Add to bag</button>
     </div>
    </div>
   </article>
  `).join("")
  : `<p class="empty-cart">No matching finds. Try another search.</p>`;
}

function toast(msg){
 const el=document.getElementById("toast");
 el.textContent=msg;
 el.classList.add("show");
 clearTimeout(toast.timer);
 toast.timer=setTimeout(()=>el.classList.remove("show"),2100);
}

function setFilter(filter){
 activeFilter=filter;
 document.querySelectorAll(".pill").forEach(b=>
  b.classList.toggle("active",b.dataset.filter===filter)
 );
 renderProducts();
 document.getElementById("discover").scrollIntoView({behavior:"smooth",block:"start"});
}

function updateCart(){
 const count=[...cart.values()].reduce((n,x)=>n+x.qty,0);

 document.getElementById("cartCount").textContent=count;
 document.getElementById("cartTotal").textContent=count;

 const items=[...cart.values()];

 document.getElementById("cartItems").innerHTML=items.length
  ? items.map(x=>`
   <div class="cart-row">
    <img src="${x.product.img}" alt="">
    <div>
     <b>${x.product.name}</b>
     <small>${x.product.tag}</small>
     <div class="qty">
      <button data-minus="${x.product.id}">−</button>
      <span>${x.qty}</span>
      <button data-plus="${x.product.id}">+</button>
     </div>
    </div>
    <button class="remove-item" data-remove="${x.product.id}" aria-label="Remove">×</button>
   </div>
  `).join("")
  : `<p class="empty-cart">Your bag is waiting for something lovely.</p>`;
}

function openCart(){
 document.getElementById("cartDrawer").classList.add("open");
 document.getElementById("overlay").classList.add("show");
}

function closePanels(){
 document.getElementById("cartDrawer").classList.remove("open");
 document.getElementById("quickModal").classList.remove("open");
 document.getElementById("overlay").classList.remove("show");
}

function showQuick(p){
 document.getElementById("modalContent").innerHTML=`
  <div class="modal-layout">
   <img src="${p.img}" alt="${p.name}">
   <div>
    <p class="eyebrow">${p.tag}</p>
    <h2>${p.name}</h2>
    <p>Explore this lovely find at Once Upon a Time. Product selection and availability may vary by store.</p>
    <button class="btn btn-primary" data-modal-add="${p.id}">Add to Bag ＋</button>
   </div>
  </div>
 `;
 document.getElementById("quickModal").classList.add("open");
 document.getElementById("overlay").classList.add("show");
}

renderCategories();
renderProducts();
updateCart();

document.getElementById("year").textContent=new Date().getFullYear();

categoryGrid.addEventListener("click",e=>{
 const b=e.target.closest("[data-category]");
 if(b)setFilter(b.dataset.category);
});

document.getElementById("filterPills").addEventListener("click",e=>{
 const b=e.target.closest("[data-filter]");
 if(b)setFilter(b.dataset.filter);
});

productGrid.addEventListener("click",e=>{
 const add=e.target.closest("[data-add]");
 const heart=e.target.closest("[data-save]");

 if(add){
  const p=products.find(x=>x.id===add.dataset.add);
  const old=cart.get(p.id);
  cart.set(p.id,{product:p,qty:(old?.qty||0)+1});
  updateCart();
  toast(`${p.name} added to your bag`);

 }else if(heart){
  const id=heart.dataset.save;
  saved.has(id)?saved.delete(id):saved.add(id);
  renderProducts();
  toast(saved.has(id)?"Saved to favourites":"Removed from favourites");

 }else{
  const card=e.target.closest(".product-card");

  if(card){
   const idx=[...productGrid.children].indexOf(card);

   const visible=products.filter(p=>
    (activeFilter==="all"||p.category===activeFilter)&&
    (`${p.name} ${p.tag} ${categoryNames[p.category]}`).toLowerCase().includes(searchTerm)
   );

   if(visible[idx])showQuick(visible[idx]);
  }
 }
});

document.getElementById("modalContent").addEventListener("click",e=>{
 const b=e.target.closest("[data-modal-add]");
 if(!b)return;

 const p=products.find(x=>x.id===b.dataset.modalAdd);
 const old=cart.get(p.id);

 cart.set(p.id,{product:p,qty:(old?.qty||0)+1});
 updateCart();
 toast(`${p.name} added to your bag`);
 closePanels();
});

document.getElementById("cartItems").addEventListener("click",e=>{
 const plus=e.target.closest("[data-plus]");
 const minus=e.target.closest("[data-minus]");
 const remove=e.target.closest("[data-remove]");

 const id=(plus||minus||remove)?.dataset.plus||
          (plus||minus||remove)?.dataset.minus||
          (plus||minus||remove)?.dataset.remove;

 if(!id)return;

 const item=cart.get(id);

 if(plus)item.qty++;
 if(minus)item.qty--;
 if(remove||item.qty<=0)cart.delete(id);

 updateCart();
});

document.getElementById("cartOpen").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closePanels);
document.getElementById("overlay").addEventListener("click",closePanels);
document.getElementById("modalClose").addEventListener("click",closePanels);

document.getElementById("searchToggle").addEventListener("click",()=>{
 document.getElementById("searchBar").classList.toggle("open");
 document.getElementById("searchInput").focus();
});

document.getElementById("searchClose").addEventListener("click",()=>{
 document.getElementById("searchBar").classList.remove("open");
 document.getElementById("searchInput").value="";
 searchTerm="";
 renderProducts();
});

document.getElementById("searchInput").addEventListener("input",e=>{
 searchTerm=e.target.value.trim().toLowerCase();
 activeFilter="all";

 document.querySelectorAll(".pill").forEach(b=>
  b.classList.toggle("active",b.dataset.filter==="all")
 );

 renderProducts();
 document.getElementById("discover").scrollIntoView({behavior:"smooth",block:"start"});
});

document.getElementById("sortSelect").addEventListener("change",renderProducts);

document.getElementById("checkoutBtn").addEventListener("click",()=>{
 if(!cart.size){
  toast("Your shopping bag is empty");
  return;
 }

 const lines=[...cart.values()]
  .map(x=>`${x.product.name} x ${x.qty}`)
  .join("%0A");

 window.open(
  `https://wa.me/?text=${encodeURIComponent("Hello Once Upon a Time! I would like to ask about:%0A"+lines)}`,
  "_blank"
 );
});

document.querySelector(".menu-toggle").addEventListener("click",()=>{
 document.getElementById("mainNav").classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach(a=>
 a.addEventListener("click",()=>{
  document.getElementById("mainNav").classList.remove("open");
 })
);

document.getElementById("backTop").addEventListener("click",()=>{
 window.scrollTo({top:0,behavior:"smooth"});
});

window.addEventListener("scroll",()=>{
 document.getElementById("backTop").classList.toggle("show",window.scrollY>450);
});

document.addEventListener("keydown",e=>{
 if(e.key==="Escape")closePanels();
});
