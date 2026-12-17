// მონაცემები

const age = 15;
const isStudent = true;
const hasCoupon = false;
const tickets = 7;
const TICKET_PRICE = 8;
const GROUP_SIZE = 3;

// ლოგიკური შემოწმებები;
const isAdult = age >= 18; // false
const studentDiscount = isStudent && !hasCoupon; //true
const freeSnack = age < 12 || hasCoupon; // false

// არითმეტიკული გამოთვლები
const ticketsCost = tickets * TICKET_PRICE;
const leftoverTickets = tickets % GROUP_SIZE;
const fullGroups = (tickets-leftoverTickets) / GROUP_SIZE;


console.log("isAdult: " + isAdult);
console.log("studentDiscount: " + studentDiscount);
console.log("freeSnack: " + freeSnack);
console.log("ticketsCost: " + ticketsCost);
console.log("leftoverTickets: " +leftoverTickets);
console.log("fullGroups: " + fullGroups);

console.log(`ჯგუფები: ${fullGroups}, დარჩა: ${leftoverTickets}`);
