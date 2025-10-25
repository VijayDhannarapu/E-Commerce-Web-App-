const cart = document.getElementById("cart");
const Home = document.getElementById("Home");
const banner = document.getElementById("banner");
const bannerImage = document.getElementById('banner-image');
const apiLink = "https://api.escuelajs.co/api/v1/products";

let allProducts = document.getElementById('Products') 
const eachPoduct = document.getElementById('eachPoduct')
const eachProductImage = document.getElementById('eachProductImage');
const eachPoductPrice = document.getElementById('eachPoductPrice');
const eachPoductName = document.getElementById('eachPoductName');
const itemName = document.getElementById('itemName');

let productsTag = document.getElementById("productsTag");
let cartTag = document.getElementById("cartTag");
let categoryTag = document.getElementById('categoryTag');

let image = document.getElementById("productsDetailsImage");
let description = document.getElementById("productsDetailsDescription")
let price = document.getElementById("eachPoductPrice")
let productName = document.getElementById("eachPoductName")
let productsDetails = document.getElementById('productsDetails');
let productsDetailsItemName = document.getElementById("productsDetailsItemName")
let categoryProducts = document.getElementById('categoryProducts');
let btnAddToCart = document.getElementById("addToCart");
let cartTotalMoney = document.getElementById('cartTotalMoney');

let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
let totalIndex = -1;

/* ------------  navbar elements hover -------------*/
cart.addEventListener('mouseover' , () =>{
    cart.innerHTML = "Cart";
})
cart.addEventListener('mouseout' , () =>{
    cart.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> `;
})

Home.addEventListener('mouseover' , () =>{
    Home.innerHTML = "Home";
})
Home.addEventListener('mouseout' , () =>{
    Home.innerHTML = `<i class="fa-solid fa-house"></i>`;
})


/* ------------  auto slide images -------------*/
let i = 0;
function slideImages(){
    setInterval( () =>{
         if(i < 2){
            i = i+1;
            bannerImage.src = `images/banner${i+1}.jpg`
         }
         else{
            i = 0;
            bannerImage.src = `images/banner${i+1}.jpg`
         }
    },2000);
}
slideImages()

/* ------------  getting data -------------*/

async function getData(apiLink) {
    let drawnData = await fetch(apiLink);
    let respond = drawnData.json();
    console.log(respond)
    if(!drawnData.ok){
        window.alert("No data found...");
    }
    return respond
}

async function data(){
    let res = await getData(apiLink) ;
    let n = 15
    displayInpage(res,n) 
    
}
data();

// ------------ Getting Caegories Data ------------
async function dataCategories() {
    let res = await getData("https://api.escuelajs.co/api/v1/categories");
    displayCategories(res)
}

// ------------ Display Categories Products ------------
dataCategories()
function displayCategories(res){
    let html = ''

    for(let i = 0 ; i < 5 ;i++){
        html+=`        
        <div id="categoryEachProducts" class = "allCategories">
            <img src="${res[i].image}" alt="" referrerpolicy="no-referrer" id="${res[i].name}" >
            <p id="categoryName">${res[i].name}</p>
        </div>`
    }
    categoryProducts.innerHTML = html;
}

categoryProducts.addEventListener('click',(event)=>{
    if(event.target.classList.contains = 'allCategories'){
        showSeleteCategories(event.target.id);
        
    }
})
let itemsInPage = [];
async function showSeleteCategories(productName) {
    let productsData = await getData(apiLink);
    displayInpage(productsData , productsData.length/4)
    allProducts.innerHTML = ""
    let i = 0;
    let html = "";  
    while(i < productsData.length/4){
    console.log(productsData[i].category.name)
    if(productsData[i].category.name == productName){
        html += `
        <div id="eachPoduct" class = "everyProduct" data-index = ${totalIndex = totalIndex+1}>
            <img src="${productsData[i].images[0]}" alt="" id="eachProductImage" referrerpolicy="no-referrer" >
            <p id="eachPoductPrice">$${productsData[i].price}</p>
            <p id="eachPoductName">${productsData[i].title}</p>
            <p id="itemName">${productsData[i].category.name}</p>
        </div>`
        x = {
            productId : productsData[i].id,
            images : productsData[i].images[0] ,
            price : productsData[i].price,
            title : productsData[i].title,
            name : productsData[i].category.name,
            description : productsData[i].description,
            isAddedToCart : check(productsData[i].id)
        }
        itemsInPage.push(x);
        
    }
    i++;
    }
    allProducts.innerHTML = html;
}

// ------------ Display Products in Page ------------

function displayInpage(productsData,n){
        allProducts.style.display = 'flex';
        productsTag.style.display= 'block'
        banner.style.display = 'flex';
        productsDetails.style.display = 'none'
        cartTag.style.display = 'none';
        cartTotalMoney.style.display='none';
        AllcartItems.style.display='none';
        categoryTag.style.display = 'block'
        categoryProducts.style.display = 'flex';
        
    let html = "";   
    for(let i = 0; i < n; i++){
        html += `
        <div id="eachPoduct" class = "everyProduct" data-index = ${totalIndex = totalIndex+1}>
            <img src="${productsData[i].images[0]}" alt="" id="eachProductImage" referrerpolicy="no-referrer" >
            <p id="eachPoductPrice">$${productsData[i].price}</p>
            <p id="eachPoductName">${productsData[i].title}</p>
            <p id="itemName">${productsData[i].category.name}</p>
        </div>`
        x = {
            productId : productsData[i].id,
            images : productsData[i].images[0] ,
            price : productsData[i].price,
            title : productsData[i].title,
            name : productsData[i].category.name,
            description : productsData[i].description,
            isAddedToCart : check(productsData[i].id)
        }
        itemsInPage.push(x);
    }
    allProducts.innerHTML = html;
    console.log(itemsInPage);
}

// ------------ Check Product in Cart ------------
function check(productId){
    if(cartItems !== null){
            for(let i = 0 ; i < cartItems.length ; i++){
                if(productId === cartItems[i].productId){
                    return true;
                }
            }
    }

    return false 
}

// ------------ Open Product with complete details ------------
allProducts.addEventListener('click' , (event)=>{
   if(event.target.classList.contains = "everyProduct"){
     let div = event.target.closest("div");
     if(div.id === "eachPoduct"){
        allProducts.style.display = 'none';
        productsTag.style.display= 'none'
        banner.style.display = 'none';
        productsDetails.style.display = 'flex'
        cartTotalMoney.style.display='none';
        AllcartItems.style.display='none'
        categoryTag.style.display = 'none'
        categoryProducts.style.display = 'none';
        console.log(itemsInPage[div.dataset.index])
        let pro = itemsInPage[div.dataset.index];
        image.src = `${pro.images}`
        description.textContent = `${pro.description}`
        price.textContent = `$ ${pro.price}`
        productName.textContent = `${pro.title}`
        productsDetailsItemName.textContent = `${pro.name}`

        if(pro.isAddedToCart === true){
            btnAddToCart.textContent = `Added`;
        }
        else{
            btnAddToCart.textContent = `Add to Cart`;
        }
        btnAddToCart.onclick =()=>{
            if(pro.isAddedToCart == true){
                btnAddToCart.textContent = `Add to Cart`;
                pro.isAddedToCart = false;
                for(let i = 0 ; i < cartItems.length ; i++){
                    if(cartItems[i].productId == itemsInPage[div.dataset.index].productId){
                        cartItems.splice(i,1);
                        break;
                    }
                }
            }
            else{
                btnAddToCart.textContent = `Added`;
                pro.isAddedToCart = true;
                cartItems.push(itemsInPage[div.dataset.index]);
            }
            updateLocalStorage();
        }
        }

   }
})

// ------------ UpdateLS ------------
function updateLocalStorage(){
    localStorage.setItem("cartItems",JSON.stringify(cartItems));
}


let AllcartItems = document.getElementById("AllcartItems");
let cartItemName = document.getElementById("cartItemName");
let cartImage = document.getElementById("cartImage");
let cartItemPrice = document.getElementById("cartItemPrice");

//------------ Display cart items ------------
function showCart(){
    allProducts.style.display = 'none';
    productsTag.style.display= 'none'
    banner.style.display = 'none';
    productsDetails.style.display = 'none'
    cartTag.style.display='block';
    cartTotalMoney.style.display='block';
    AllcartItems.style.display='block'
    categoryTag.style.display = 'none'
    categoryProducts.style.display = 'none';
    let addItems = ''
    let totalMoney = 0
    cartItems.forEach(element => {
        totalMoney = totalMoney + element.price;
        addItems+=`        
        <div class="eachItem" id = ${element.productId}>
            <img src="${element.images}" alt="" id="cartImage">
            <p id="cartItemName">${element.title}</p>
            <p id="cartItemPrice">$${element.price}</p>
            <button class="remove" id="deletebtn">Remove</button>
            <button class="BuyNow">Buy Now</button>
        </div>`
    });
    AllcartItems.innerHTML = addItems;
    cartTotalMoney.textContent = `Total Amount: $${totalMoney}`
}

// ------------ Delete Cart Items ------------
AllcartItems.addEventListener('click',(event)=>{
    if(event.target.classList.contains = "remove"){
        if(event.target.id == "deletebtn"){
        let div = event.target.closest('div');
        for(let i = 0 ; i < cartItems.length ;i++){
            if(cartItems[i].productId == div.id){
                cartItems[i].isAddedToCart = false;
                cartItems.splice(i,1);
                updateLocalStorage();
                showCart();
                break
            }
        }
        }
    }
})