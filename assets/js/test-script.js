function calculate() {
    let a = 10;
    let b = 20;
    return a + b;
}

let result = calculate();
console.log(result);















































    



//   --------------------------------------------------------------------------------------------------------------------
  
                                                                //  ۳. تمرین سوم: سیستم مدیریت سفارش فروشگاه
// const orders = [
//     { id: 1, customer: "Ali", total: 450, status: "paid" },
//     { id: 2, customer: "Sara", total: 120, status: "pending" },
//     { id: 3, customer: "Reza", total: 800, status: "paid" },
//     { id: 4, customer: "Mina", total: 300, status: "cancelled" },
//     { id: 5, customer: "Erfan", total: 650, status: "paid" },
//     { id: 6, customer: "Amir", total: 200, status: "pending" },
//     { id: 7, customer: "Neda", total: 950, status: "paid" }
// ];

//     // تعداد سفارش‌های پرداخت‌شده، در انتظار پرداخت و لغوشده.

// const paid = [];
// const pendding = [];
// const cancelled = [];

// for(const ord of orders){
//     if(ord.status === "paid"){
//         paid.push(ord);
//     }
//     else if(ord.status === "cancelled"){
//         cancelled.push(ord);
//     }
//     else{
//         pendding.push(ord);
//     }
// }
// ;
// console.log(paid);
// console.log(pendding);
// console.log(cancelled);

// // مجموع درآمد حاصل از سفارش‌های پرداخت‌شده.

// let sum = 0;
// for(const ord of paid){
//     sum+=ord.total;
// }
// console.log(sum);

// // میانگین مبلغ سفارش‌های پرداخت‌شده.
// console.log(sum/paid.length);

// // گران‌ترین سفارش پرداخت‌شده و اطلاعات کامل مشتری آن.

// let mostPaid = 0;
// let mostPaidData = 0;
// for(const ord of paid){
//     if(ord.total > mostPaid){
//         mostPaid = ord.total;
//         mostPaidData = ord;
//     }
// }
// console.log(mostPaidData);

// // نام مشتریانی که سفارششان لغو شده.
// console.log(cancelled[0].customer);

// // درصد سفارش‌های پرداخت‌شده نسبت به کل سفارش‌ها.

// console.log((paid.length/orders.length)*100); 

// const top = [];
// for(const ord of paid){
//     if(ord.total > 600){
//         top.push(ord.customer);
//     }
// }
// console.log(top);







// ---------------------------------------------------------------------------------------------------------------




                                                    // تمرین دوم: سیستم مدیریت محصولات فروشگاه

// const products = [
//     { name: "Laptop", price: 1200, stock: 5 },
//     { name: "Mouse", price: 25, stock: 0 },
//     { name: "Keyboard", price: 75, stock: 12 },
//     { name: "Monitor", price: 300, stock: 3 },
//     { name: "Headphone", price: 150, stock: 0 },
//     { name: "Phone", price: 900, stock: 8 }
// ];

// // محصولات موجود و ناموجود را تفکیک کند.

// const have = [];
// const notHave = [];

// for (const pr of products) {
//     if (pr.stock === 0) {
//         notHave.push(pr);
//     }
//     else {
//         have.push(pr);
//     }
// };
// console.log(have);
// console.log(notHave);


// // گران‌ترین محصول فروشگاه را پیدا کند.

// let topPrice = 0;
// let topPriceName = "";

// for (const pr of products) {
//     if (pr.price > topPrice) {
//         topPrice = pr.price;
//         topPriceName = pr;
//     }
// };
// console.log(topPriceName);
//         // اطلاعات کامل گران‌ترین محصول را نمایش دهد.
// console.log(topPriceName.name);

// // میانگین قیمت محصولات را محاسبه کند.

// let sum = 0;

// for (const pr of products) {
//     sum += pr.price;
// };
// console.log(sum / products.length);

// // مجموع ارزش موجودی انبار را محاسبه کند.

// console.log(typeof (products[0].price));//Number

// let value = 0;
// // sum=0;  میتونم اینکارو بکنم که پایین بتونم از این متغیر بازم استفاده کنم؟ تو خوانش کد مشکلی پیش نمیاد؟
// let max = 0
// for (const pr of products) {
    
//     value=pr.price * pr.stock ;
//     max+=value;
// };
// console.log(max);

// // تعداد محصولات ناموجود را نمایش دهد.
// console.log(notHave.length);






















// -------------------------------------------------------------------------------------------------------------------

                                                // تمرین اول: سیستم مدریت نمرات دانش اموزان

// const students = [
//     { name: "Ali", score: 18 },
//     { name: "Sara", score: 9 },
//     { name: "Erfan", score: 15 },
//     { name: "Reza", score: 7 },
//     { name: "Mina", score: 20 },
//     { name: "Amir", score: 12 }
// ];

// const passedStudents = [];
// const failedStudents =[];

// for(const std of students){
//     if(std.score >= 10){
//         passedStudents.push(std);
//     }
//     else{
//         failedStudents.push(std);
//     }
// };


// let sum =0;

// for(const score of students){
//     sum+=score.score;
// }
// console.log(sum/students.length);


// let top= 0;
// let B=0;
// for(const best of students){
//     if(best.score>top){
//         top=best.score
//         B=best;
//     }
// }


// console.log(passedStudents.length);