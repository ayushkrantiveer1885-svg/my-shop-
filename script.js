const products = [

{
name:"Tomato",
price:40,
unit:"kg",
image:"https://images.unsplash.com/photo-1546094096-0df4bcaaa337?q=80&w=800&auto=format&fit=crop"
},

{
name:"Potato",
price:30,
unit:"kg",
image:"https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=800&auto=format&fit=crop"
},

{
name:"Onion",
price:35,
unit:"kg",
image:"https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?q=80&w=800&auto=format&fit=crop"
},

{
name:"Carrot",
price:60,
unit:"kg",
image:"https://images.unsplash.com/photo-1447175008436-054170c2e979?q=80&w=800&auto=format&fit=crop"
},

{
name:"Cabbage",
price:45,
unit:"kg",
image:"https://images.unsplash.com/photo-1611105637889-3afd7295bdbf?q=80&w=800&auto=format&fit=crop"
},

{
name:"Cauliflower",
price:55,
unit:"kg",
image:"https://images.unsplash.com/photo-1510627498534-cf7e9002facc?q=80&w=800&auto=format&fit=crop"
},

{
name:"Brinjal",
price:50,
unit:"kg",
image:"https://image.shutterstock.com/z/stock-photo-close-up-round-fresh-organic-raw-purple-eggplant-in-farmer-s-market-healthy-and-delicious-purple-1460407469.jpg"
},

{
name:"Capsicum",
price:70,
unit:"kg",
image:"https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?q=80&w=800&auto=format&fit=crop"
},

{
name:"Pumpkin",
price:35,
unit:"kg",
image:"https://images.unsplash.com/photo-1570586437263-ab629fccc818?q=80&w=800&auto=format&fit=crop"
},

{
name:"Spinach",
price:25,
unit:"kg",
image:"https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=800&auto=format&fit=crop"
},

{
name:"Apple",
price:120,
unit:"kg",
image:"https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?q=80&w=800&auto=format&fit=crop"
},

{
name:"Banana",
price:50,
unit:"kg",
image:"https://www.thedailymeal.com/img/gallery/the-astonishingly-low-cost-of-a-single-whole-foods-banana/l-intro-1668962689.jpg"
},

{
name:"Orange",
price:90,
unit:"kg",
image:"https://images.unsplash.com/photo-1580052614034-c55d20bfee3b?q=80&w=800&auto=format&fit=crop"
},

{
name:"Mango",
price:150,
unit:"kg",
image:"https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=800&auto=format&fit=crop"
},

{
name:"Grapes",
price:110,
unit:"kg",
image:"https://images.unsplash.com/photo-1537640538966-79f369143f8f?q=80&w=800&auto=format&fit=crop"
},

{
name:"Watermelon",
price:35,
unit:"kg",
image:"https://images.unsplash.com/photo-1563114773-84221bd62daa?q=80&w=800&auto=format&fit=crop"
},

{
name:"Lays",
price:20,
unit:"",
image:"https://perspectivebranding.com/wp-content/uploads/Global-Lays-Bag_FINAL.jpg"
},

{
name:"Chocolate",
price:20,
unit:"",
image:"https://images.unsplash.com/photo-1621939514649-280e2ee25f60?q=80&w=800&auto=format&fit=crop"
},

{
name:"Ice Cream",
price:30,
unit:"",
image:"https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?q=80&w=800&auto=format&fit=crop"
},

{
name:"Pepsi",
price:40,
unit:"",
image:"https://images.unsplash.com/photo-1629203851122-3726ecdf080e?q=80&w=800&auto=format&fit=crop"
}

];

const container = document.getElementById("productContainer");
const billItems = document.getElementById("billItems");
const grandTotal = document.getElementById("grandTotal");
const notification = document.getElementById("notification");

let cart = [];

function renderProducts(list){

container.innerHTML = "";

list.forEach((product,index)=>{

container.innerHTML += `

<div class="card">

<img src="${product.image}" alt="${product.name}">

<div class="card-content">

<h3>${product.name}</h3>

<div class="price">
₹${product.price}${product.unit ? "/" + product.unit : ""}
</div>

<div class="qty-box">

<button onclick="changeQty(${index},-1)">-</button>

<span id="qty${index}">1</span>

<button onclick="changeQty(${index},1)">+</button>

</div>

<button class="add-btn" onclick="addToCart(${index})">
Add To Cart
</button>

</div>
</div>

`;

});

}

renderProducts(products);

function changeQty(index,value){

let qtyElement = document.getElementById("qty"+index);

let qty = parseInt(qtyElement.innerText);

qty += value;

if(qty < 1){
qty = 1;
}

qtyElement.innerText = qty;

}

function addToCart(index){

let qty = parseInt(
document.getElementById("qty"+index).innerText
);

cart.push({
name:products[index].name,
price:products[index].price,
qty:qty
});

showNotification(products[index].name);

}

function showNotification(productName){

notification.innerText = `${productName} added to cart ✅`;

notification.classList.add("show");

setTimeout(()=>{
notification.classList.remove("show");
},2000);

}

function openBill(){

billItems.innerHTML = "";

let total = 0;

cart.forEach(item=>{

let itemTotal = item.price * item.qty;

total += itemTotal;

billItems.innerHTML += `

<div class="bill-item">

<div>
${item.name} x ${item.qty}
</div>

<div>
₹${itemTotal}
</div>

</div>

`;

});

grandTotal.innerText = "Grand Total: ₹" + total;

document.getElementById("billPage").style.display = "block";

}

function closeBill(){

document.getElementById("billPage").style.display = "none";

}

function searchProducts(){

let input = document
.getElementById("searchInput")
.value
.toLowerCase();

let filtered = products.filter(product =>
product.name.toLowerCase().includes(input)
);

renderProducts(filtered);

}