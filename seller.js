let url = "https://uhjilehep.github.io/middle2627Les12/db.json";
const wrapper = document.querySelector(".container");

// 1. Отримуємо id з GET-параметра (наприклад: seller.html?id=2 -> id = "2")
const urlParams = new URLSearchParams(window.location.search);
const sellerId = urlParams.get('id');

fetch(url)
.then(async (res) => {
    let data = await res.json();
    console.log(data);
    
    // 2. Шукаємо продавця в масиві users за id
    const seller = data.users.find(user => user.id == sellerId);
    
    drawSeller(seller);
})

function drawSeller(user) {
    wrapper.innerHTML = `
        <div class="card">
            <h2 class="sellerName">${user.name} ${user.surname || ''}</h2>
            <p class="sellerNickname">Нікнейм: ${user.nickname || 'відсутній'}</p>
            <img class="productPhoto" src="${user.photoUrl || user.photo_url}">
        </div>
    `;
}