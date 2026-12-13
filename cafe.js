//Cafe.js is the program for our cafe
const cafeName = "Corner Cafe"
const customer = " Nino "
let theDrink = "Latte"
let order = 1
let totalPrice = 6
let isPaid = false 
console.log("Corner" + " Cafe" + " is" + " open" )
console.log("Customer: " + customer)
console.log(order + " x " + theDrink)
console.log("Total: " + totalPrice)
console.log("Paid: " + isPaid)
console.log(typeof customer, typeof order, typeof isPaid)
// it will print string, number , boolean 
console.log(`Customer:${customer}`)
console.log(`Order x ${order}`)
console.log(`Total: ${totalPrice}`)
console.log(`Paid: ${isPaid}`)
// changes happen because of another coffee lol
//--- After CHanges ---
order = order + 1 
console.log(order)
totalPrice = totalPrice + 6 
console.log(totalPrice + " Gel")
isPaid = true
console.log(isPaid)
// 
const orderLine = `Order: ${order} x ${theDrink}`;
console.log(`Customer: ${customer}`)
console.log(`Total Orde: ${order}`)
console.log(`Total Price: ${totalPrice}`)
console.log(`Payment is paid: ${isPaid}`)
console.log(orderLine)
let tableNumber = 5 
let mobile = "591 12 13 14"
console.log(typeof tableNumber, typeof orderLine)
// I choose table number as a number , because it is literally, and I choose phone as a string because it's long and easier as a string to modify later. 