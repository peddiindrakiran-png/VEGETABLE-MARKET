let products = {
    tomato: {name:"Tomato", price:40},
    Potato: {name:"Potato", price:50},
    spinach: {name:"spinach", price:20},
    Carrot: {name:"Carrot", price:20},
    onions: {name:"onions", price:20},
    cabbage: {name:"Cabbage", price:20},
    cauliflower: {name:"cauliflower", price:20}
};

document.addEventListener("DOMContentLoaded", function(){

    let checkboxes = document.querySelectorAll('input[type="checkbox"]');

    checkboxes.forEach(box => {
        box.addEventListener("change", function(){

            if(this.checked){

                let id = this.id;
                let cart = JSON.parse(localStorage.getItem("cart")) || {};

                if(cart[id]){
                    cart[id].qty += 1;
                }else{
                    cart[id] = {
                        name: products[id].name,
                        price: products[id].price,
                        qty: 1
                    };
                }

                localStorage.setItem("cart", JSON.stringify(cart));

                alert(products[id].name + " added to cart");

                this.checked = false;
            }

        });
    });

});