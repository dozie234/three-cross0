const product=[{
    name:"Summer Tees ",
    image:"image/all or nth 1.jpg",
    price:"18,000"
},{
    name:"Summer Tees B",
    image:"image/all or nth 2.jpg",
    price:"18,000" 
},{
    name:"Summer Shorts",
    image:"image/shorts grey.jpg",
    price:"20,000"
},{
    name:"Summer Shorts",
    image:"image/shorts.jpg",
    price:"20,000"
},{
    name:"Flared Legins",
    image:"image/jump suit.jpg",
    price:"13,000"
},{
      name:"Flared Legins",
    image:"image/jump suit black.jpg",
    price:"13,000" 
},{
    name:"Summer Girl Tees",
    image:"image/sleave grey.jpg",
    price:"13,000"
},{
      name:"Summer Girl Tees",
    image:"image/sleave black.jpg",
    price:"13,000"
},{
    name:"skull cap",
    image:"image/head warmer.jpg",
    price:"15,000"
}]

let productsHtml ='';

product.forEach((products) =>{
  productsHtml += `
   <div class="grids">
    <img src="${products.image}" alt="">
    <p>${products.name}</p>
    <p>&#8358;${products.price}</p>
    <button class="js">Add to cart</button>
  </div>
  `
  console.log(productsHtml)
})
document.querySelector('.js-con').innerHTML=productsHtml
let cart =0;
document.querySelectorAll('.js').forEach((button) =>{
    button.addEventListener('click' , ()=>{
      cart+=1
      document.querySelector('.carnu').innerHTML=cart
    })
    
})

function cartButton(){
    alert(' Sorry but Our online cart is not ready yet. Please place your order by clicking the whatsapp button below')
}


var show =0;
function display(){
    var all_images = document.getElementsByClassName("slide");
    for(var i =0;i<all_images.length;i++){
        all_images[i].style.display="none";
    }
    show++;
    if(show>all_images.length){
        show = 1;
    }
    all_images[show-1].style.display = "block";
    setTimeout(display,1000);
}
window.onload= display();