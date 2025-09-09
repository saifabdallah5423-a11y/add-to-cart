const cart = document.getElementById('cartLogo'),
    ListProduct = document.querySelector('.cartTab'),
    close = document.getElementById('close'),
    productList = document.querySelector('.productList'),
    count = document.getElementById('count');

// cart list open
cart.addEventListener('click', function (){
    ListProduct.style.transform = 'translateX(0)';
});
// cart list close
close.addEventListener('click',function (){
    ListProduct.style.transform = 'translateX(100%)';
})
// if click Escape close the list product
document.onkeyup = function (e){
    if (e.key === 'Escape'){
        ListProduct.style.transform = 'translateX(100%)';
    }
}


const products = [
    {
        id: 1,
        title: 'iphone 13',
        price: '$8000',
        img: 'images/0.png'
    },
    {
        id: 2,
        title: 'iphone 13',
        price: '$600',
        img: 'images/1.png'
    },
    {
        id: 3,
        title: 'iphone 13',
        price: '$1200',
        img: 'images/2.png',
    },
    {
        id: 4,
        title: 'iphone 13',
        price: '$1000',
        img: 'images/3.png'
    },
    {
        id: 5,
        title: 'iphone 13',
        price: '$400',
        img: "images/4.png"
    }
]




// const numberProduct = document.getElementById('numberProduct');

// Render product list
products.forEach((product, index) => {
    const item = document.createElement('div');
    item.classList.add('item');
    item.innerHTML = `
    <img src="${product.img}" alt="">
    <div class="title">${product.title}</div>
    <div class="price">${product.price}</div>
    <button class="addCart" onclick="addToCart(${index})">Add To Cart</button>
    `;
    productList.appendChild(item);
});

function addToCart(index){
    const product = products[index];

    const item = document.createElement('div');
    item.classList.add('item');
    item.innerHTML = `
        <img src="${product.img}" alt="">
        <div class="title">${product.title}</div>
        <div class="price">$${product.price}</div>
        <div class="counter">
            <span id="pluss" onclick="add()">+</span>
            <span id="count">0</span>
            <span id="minuss">--</span>
        </div>
        <div class="delIcon">
            <i class="fa-solid fa-trash"></i>
        </div>
    `;
    ListProduct.appendChild(item);
}

let counter =0;

function add () {
    counter++
    console.log(counter)
    // count.textContent = `${counter}`
}

