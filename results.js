//1. ჩაწერე, რას დაბეჭდავს თითოეული გამოსახულება. სტრიქონის შედეგი ბრჭყალებში ჩაწერე (მაგ. `"72"`), რიცხვი ბრჭყალების გარეშე.

console.log(10 % 4) ;  //2
console.log(3 + 4 * 2);  // 11
console.log((3 + 4) * 2);  // 14
console.log("7" + 2);  // 72
console.log("7" - 2);  //5
console.log("10" / "2");  // 5
console.log(2 + 2 + "2");   // 42
console.log("2" + 2 + 2);  // 222
console.log("3" == 3) ;  // true
console.log("3" === 3);  // false
// false-ს ჯავასთვის  რიცხვად გარდაიქმნება და ხდება 0; არამკაცრი შედარების (==) დროს გამოიტანს პასუხს true. სამმაგი ტოლობის დროს false იქნება
console.log(false == 0);  // true
console.log(Number("")) ; // 0
console.log(Number("7px")); // Nan

//perseInt სტრიქონიდან(ტექსტიდან) კითხულობს მთელ რიხვს, ამიტომაც გამოიტანს მხოლოდ 7-ს
console.log(parseInt("7px")); //  7
//parseFloat გამოაქვს ათწილადი 3,5 და შესრულდება დამატება +1.
console.log(parseFloat("3.5kg") + 1); // 4.5
console.log("4" * "5" - 1) // 19

// 2. რა ტიპია შედეგი?

console.log(typeof ("5" + 3));  // 53 - string
console.log(typeof ("5" - 3));  //2 number
console.log(typeof (5 > 3));     // true, boolean
console.log(typeof Number("abc")); // NaN number ( არის ტექსტი, ამიტომაც გამოდის not a number )
console.log(typeof "false");    // string (ბრჭყალების გამო სტრინგია)
console.log(typeof (10 % 3));   // 1 number

// 3. იპოვე ბაგი: ფასების ჯამი


const price1 = "20";
const price2 = "15";

console.log(price1 + price2);       //2015
console.log((price1 + price2) / 2);    // 2015/2=1007,5

// გავასწოროთ ისე რომ  პასუხები სწორად მივიღოთ.
console.log(Number(price1) + Number(price2));
console.log(((Number(price1) + Number(price2)) / 2));    

// **შესრულებულია, თუ:** ორივე ვარაუდი ჩაწერილია, გასწორებული კოდი ბეჭდავს `35` და `17.5`-ს.

// 4. Breakout room-ები

//კლასში 47 სტუდენტია, ოთახში 6 ადგილია.


const students = 47;
const roomSize = 6;

const leftover = students % roomSize ;
const fullRooms = (students - (students % roomSize)) / roomSize;

console.log ('სავსე ოთახები: '+ fullRooms );
console.log ("დარჩენილი სტუდენტები: " + leftover);

//5  კვირის დღე წრეზე

//ორშაბათი არის `0`, სამშაბათი `1`, ... კვირა `6`.

// დღეს ოთხშაბათია (`2`). რომელი დღე იქნება 25 დღეში?
const wendsday= 2 
const days=25
const targetDay= (days + wendsday) % 7 

console.log(targetDay) ;      //6 (კვირა )
 

// დღეს ორშაბათია (`0`). რომელი დღე იქნება 100 დღეში?
const monday=0;
const days2=100;
const targetDay2=days2 % 7;
 console.log(targetDay2);  //2 (ოთხშაბათი)

//6 რიცხვის გამოკვლევა `%`-ით
const n = 84;

// | `isEven` | ლუწია? |
const isEven = n % 2 === 0;

// | `isOdd` | კენტია? |
const isOdd = n % 2 !== 0;

// | `divBy3` | იყოფა 3-ზე? |
const divBy3 = n % 3 === 0;

// | `divBy5` | იყოფა 5-ზე? |
const divBy5 = n % 5 === 0;

// | `divBy3and5` | იყოფა ერთდროულად 3-ზეც და 5-ზეც? |
const divBy3and5 = divBy3 && divBy5;

// | `lastDigit` | რა არის ბოლო ციფრი? (მინიშნება: `% 10`) |
const lastDigit = n % 10 ; 

console.log ({isEven, isOdd, divBy3, divBy5, divBy3and5, lastDigit });

// 7. დროის გადაყვანა 

// 1. ფილმი 135 წუთია. გამოთვალე `hours` და `minutes` (მაგ. „2 სთ 15 წთ“).
const filmMinutes =  135 ;
const hours = (filmMinutes - (filmMinutes % 60)) / 60;
const minutes = filmMinutes % 60; 
console.log(`${hours}სთ ${minutes} წთ`) ;

// 2. ვიდეო 3725 წამია. გამოთვალე `h`, `m` და `s`.

const totalSeconds = 3725; 

const h = (totalSeconds-(totalSeconds % 3600 )) / 3600;
const remainingSeconds = totalSeconds % 3600;
const m = ( remainingSeconds - (remainingSeconds % 60)) / 60 ;
const s = remainingSeconds % 60;
console.log(`${h} სთ ${m} წთ ${s} წმ`);


// 8. ჭეშმარიტობის ცხრილი: ბიბლიოთეკა

let hasCard = true;
let hasDebt = false; 

let hasTicket = true;
let isVIP = true;

const canBorrow = hasCard && !hasDebt;
const canEnter = hasTicket || isVIP;

// 1. `canBorrow`: შეავსე ცხრილი ოთხივე კომბინაციისთვის (`hasCard`, `hasDebt` = true/false).


console.log(hasCard, hasDebt, hasCard && !hasDebt); // true false true

hasDebt = true;
console.log(hasCard, hasDebt, hasCard && !hasDebt); // true true false

hasCard = false;
hasDebt = false;
console.log(hasCard, hasDebt, hasCard && !hasDebt); // false false false

hasDebt = true;
console.log(hasCard, hasDebt, hasCard && !hasDebt); // false true false

// 2. `canEnter`: შეავსე ცხრილი ოთხივე კომბინაციისთვის (`hasTicket`, `isVIP` = true/false).


console.log(hasTicket, isVIP, hasTicket || isVIP); // true true true

isVIP = false;
console.log(hasTicket, isVIP, hasTicket || isVIP); // true false true

hasTicket = false;
isVIP = true;
console.log(hasTicket, isVIP, hasTicket || isVIP); // false true true

isVIP = false;
console.log(hasTicket, isVIP, hasTicket || isVIP); // false false false


//  9. ფრჩხილები და პრიორიტეტი ლოგიკაში


let age =16 
let hasParent= true
let isBlocked = false 

// გამოიცანი `canWatch` ოთხ შემთხვევაში:
let  canWatch = (age >= 18 || hasParent) && !isBlocked;

// | 16 | true | false |
console.log  (canWatch); // true

//| 16 | true | true |
isBlocked = true
canWatch = (age >= 18 || hasParent) && !isBlocked;
console.log(canWatch);  // false

// | 20 | false | false |
age = 20 ;
hasParent = false ;
isBlocked = false 
canWatch = (age >= 18 || hasParent) && !isBlocked;
console.log(canWatch);  // true

// | 15 | false | false |

age = 15;
canWatch = (age >= 18 || hasParent) && !isBlocked;
console.log(canWatch);  // false ; 








