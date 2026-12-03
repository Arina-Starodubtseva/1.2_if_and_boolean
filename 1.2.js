//Пометка рядом с именем пользователя
console.log(" Задача 1");

let userName = 'admin';
let balance = 1600;     

if (userName === 'admin') {
    console.log('Администратор');
} else if (userName === '') {
    console.log('Гость');
} else {
    if (balance > 5000) {
        console.log('Вип-клиент');
    } else if (balance > 1000) {
        console.log('Постоянный покупатель');
    }
}

//Проверка прав на редактирование
console.log("\n Задача 2");

let user = 'netologist'; 
let orderOwner = 'leo_tolstoy';

// Редактирование разрешено, если user совпадает с orderOwner ИЛИ user равен 'admin'
if (user === orderOwner || user === 'admin') {
    console.log('Редактирование разрешено');
} else {
    console.log('Заказ нельзя редактировать');
}

//Бонусная система
console.log("\n Задача 3");

let bonusBalance = 500;         //бонусный баланс
let purchasesThisMonth = 2;     //количество покупок в этом месяце

const standardPercent = 10;     //стандартный процент
const increasedPercent = 20;    //повышенный процент
const frequentPurchaseBonus = 5; //добавка за частые покупки

let finalPercent;

if (bonusBalance > 5000) {
    finalPercent = increasedPercent;
} else {
    finalPercent = standardPercent;
}

if (purchasesThisMonth > 1) {
    finalPercent += frequentPurchaseBonus;
}

console.log(`Процент от покупки: ${finalPercent}`);