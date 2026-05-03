//zomato application 

const orderDetail = {
    orderId: 123432,
    food: ["Pizza","Biryani", "coke"],
    cost: 620,
    customer_name: "rohit",
    customer_location : "Bhopal",
}
function placedOrder(orderDetail,Callback){
    console.log("Payment is in progress");

    setTimeout(()=>{
        console.log("Payment is received and order get placed");
        Callback();
    },3000)
    }

    function preparingOrder(Callback){
        console.log("your food preparation started");

        setTimeout(()=>{
           console.log("your order is now prepared");
        Callback();
    },3000)
}
function pickUpOrder(){
    console.log("Delivery boy is on way to pickup order");
    setTimeout(()=>{
        console.log("i have picked up the order");
        Callback();
    },3000);
}
function deliverOrder(){
    console.log("i am on my way to deliver order");
    setTimeout(()=>{
        console.log("order delivered succesfully");
    },3000);
}
const Callback = ()=>{
    preparingOrder();
}
//placedOrder(orderDetail,()=>{
    preparingOrder(()=>{
        deliverOrder();
    });
//});

deliverOrder();