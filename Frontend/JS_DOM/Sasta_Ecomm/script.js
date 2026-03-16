const electronicProducts = [
    {
        id: 1,
        name: "iPhone 15",
        brand: "Apple",
        category: "Smartphone",
        price: 79999,
        inStock: true,
        rating: 4.7,
        image: "https://www.imagineonline.store/cdn/shop/files/iPhone_15_Blue_PDP_Image_Position-1__en-IN.jpg?v=1759733968"
    },
    {
        id: 2,
        name: "Galaxy S24",
        brand: "Samsung",
        category: "Smartphone",
        price: 74999,
        inStock: true,
        rating: 4.6,
        image: "https://m.media-amazon.com/images/I/61+g6KrDXdL.jpg"
    },
    {
        id: 3,
        name: "MacBook Air M3",
        brand: "Apple",
        category: "Laptop",
        price: 114900,
        inStock: false,
        rating: 4.8,
        image: "https://www.imagineonline.store/cdn/shop/files/MacBook_Air_13_in_M3_Midnight_PDP_Image_Position_1__en-IN.jpg?v=1759729102"
    },
    {
        id: 4,
        name: "Dell XPS 13",
        brand: "Dell",
        category: "Laptop",
        price: 99999,
        inStock: true,
        rating: 4.5,
        image: "https://www.cnet.com/a/img/resize/4fd34d839bb11d2de54a60c8e13caaa7b539e3aa/hub/2022/10/11/28f6b83c-0e42-4603-ae6f-78da24661635/dell-xps-13-2022-a.jpg?auto=webp&fit=crop&height=1200&width=1200"
    },
    {
        id: 5,
        name: "Sony WH-1000XM5",
        brand: "Sony",
        category: "Headphones",
        price: 29990,
        inStock: true,
        rating: 4.7,
        image: "https://www.sony.co.in/image/6145c1d32e6ac8e63a46c912dc33c5bb?fmt=pjpeg&bgcolor=FFFFFF&bgc=FFFFFF&wid=2515&hei=1320"
    },
    {
        id: 6,
        name: "iPad Air",
        brand: "Apple",
        category: "Tablet",
        price: 59900,
        inStock: true,
        rating: 4.6,
        image: "https://m.media-amazon.com/images/I/71Lcaat+UUL.jpg"
    },
    {
        id: 7,
        name: "Boat Rockerz 450",
        brand: "Boat",
        category: "Headphones",
        price: 1999,
        inStock: false,
        rating: 4.2,
        image: "https://www.boat-lifestyle.com/cdn/shop/products/eb8e0fbd-c412-48b3-9c91-5b49ddf35800.png?v=1673002681"
    },
    {
        id: 8,
        name: "LG OLED C3",
        brand: "LG",
        category: "Television",
        price: 139999,
        inStock: true,
        rating: 4.8,
        image: "https://www.lg.com/ae/images/tvs/MD06251663/gallery/77-65-GX-A_1100_13.jpg"
    },
    {
        id: 9,
        name: "PlayStation 5",
        brand: "Sony",
        category: "Gaming Console",
        price: 54990,
        inStock: false,
        rating: 4.9,
        image: "https://t4.ftcdn.net/jpg/03/57/13/43/360_F_357134347_AztRpwYCjbtgeM9l6u1NbRSvGOiATjxT.jpg"
    },
    {
        id: 10,
        name: "Canon EOS R50",
        brand: "Canon",
        category: "Camera",
        price: 68999,
        inStock: true,
        rating: 4.5,
        image: "https://m.media-amazon.com/images/I/81LskAU5h1L.jpg"
    }
];

var section = document.querySelector('section')


var allProducts = ''

electronicProducts.forEach(function (elem, index) {
    allProducts += ` <div class="product-card">
    <div class="img-cntnr">
    <div class="stock">
    ${elem.inStock ? '<h5>In Stock</h5>' : '<h5 style="background-color: rgb(221, 64, 2); border-radius: 10px;">Out of Stock</h5>'}
    </div>
    <img
    src="${elem.image}"
    alt=""
    />
    </div>
    <div class="content">
    <h4>Name: ${elem.name}</h4>
    <h4>Category: ${elem.category}</h4>
    <h4>Price: ₹ ${elem.price}/-</h4>
    <h4>Rating: ${elem.rating}</h4>
    </div>
    <div class="btns">
    <button>Remove</button>
    <button id="${index}">Add to Cart</button>
    </div>
    </div>`
})

section.innerHTML = allProducts

var cartsProduct = []

var cartScreen = document.querySelector('.cart-screen')
var homeBtn = document.querySelector('#home')
var cartBtn = document.querySelector('#cart')

function renderCart(){
    var cartsUI = ''

cartsProduct.forEach(function(elem,index){
    cartsUI += `<div class="product-card">
    <div class="img-cntnr">
    <div class="stock">
    ${elem.inStock ? '<h5>In Stock</h5>' : '<h5 style="background-color: rgb(221, 64, 2); border-radius: 10px;">Out of Stock</h5>'}
    </div>
    <img
    src="${elem.image}"
    alt=""
    />
    </div>
    <div class="content">
    <h4>Name: ${elem.name}</h4>
    <h4>Category: ${elem.category}</h4>
    <h4>Price: ₹ ${elem.price}/-</h4>
    <h4>Rating: ${elem.rating}</h4>
    </div>
    <div class="btns">
    <button onclick="removeFromCart(${index})">Remove</button>
    </div>
    </div>`
  })

cartScreen.innerHTML = cartsUI
}

section.addEventListener('click', function(dets){
    if(!dets.target.id){
        return
    }
    
    let clickedCard = electronicProducts.find(function(elem,index){
        return index == dets.target.id
    })
    
    cartsProduct.push(clickedCard)
    renderCart()
    // alert('item added to cart')
})      
        
cartBtn.addEventListener('click', function(){
    cartScreen.style.display = 'flex'
})
        
homeBtn.addEventListener('click', function(){
    cartScreen.style.display = 'none'
})

function removeFromCart(id){
    let removedItem = cartsProduct.filter(function(elem,index){
        return index !== id
    })
    cartsProduct = removedItem
    renderCart()
}