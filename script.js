let url = "https://uhjilehep.github.io/middle2627Les12/db.json"
const wrapper = document.querySelector(".container");
const cartProd = document.getElementById('cart-products');
let productsList = []

fetch(url)
.then(async (res) => {
    let data = await res.json()
    console.log(data)
    drawCards(data)
})

function drawCards(data) {
    wrapper.innerHTML = data.products.map(element => `
        <div class="card">
            <h2 class="productTitle">${element.title}</h2>
            <img class="productPhoto" src="${element.photoUrl}">
            <p class="productPrice">${element.price}</p>
            <a href="seller.html?id=${element.id}">посилання на продавця</a>
            <a href="#"><div onclick="addProductToCart(${element.id})" class="buy">Buy</div></a>
        </div>
    `).join("")
}

function openCart(){
    cartProd.classList.toggle('hide')
}

function addProductToCart(){
    let product = productsList.find(p=> {return p.id == id})
    
}