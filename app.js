// //# JavaScript Memory, Heap va Stack Savollari

// ## 8 ta nazariy va amaliy savol

// ---

// ## Savol 1: Stack va Heap farqi

// **Savol:** Stack va Heap o'rtasidagi asosiy farq nima? Har birida qanday turdagi ma'lumotlar saqlanadi?

// **Javob yozish uchun joy:**

// ```
// Sizning javobingiz:
// Stack: Bu oddiy qiymatlar (primitive types) saqlanadigan joy
// Heap:Bu  murakkab qiymatlar (reference types) saqlanadigan joy
// Farq:
// ```
// Asosiy farq stack primitive qiymatlar uchun tez va avtomatik tozalanadigan xotira Heap murakkab obyektlar uchun, dinamik va ko‘proq hajmga ega xotira. Stack’da qiymatlar nusxalanadi, Heap’da reference orqali ishlanadi.
// ---

// ## Savol 2: Primitive va Reference typelari

// **Savol:** Quyidagi kodda `a` va `b` qayerda saqlanadi (Stack yoki Heap)? Nima uchun?

// ```javascript
// let a = 10;
// let b = { name: "Ali" };
// ```

// **Javob yozish uchun joy:**

// ```
// Sizning javobingiz: "B" saqlanadi yani "heap"da
// a saqlanadi: "A" da saqlanmaydi
// b saqlanadi: "B" da saqlanadi
// Sabab:
// ```

// ## Asosiy sababi bu object malumot turi va reference turga kiradi va xotirada heapda saqlanadi

// ## Savol 3: Copy qilish muammosi

// **Savol:** Quyidagi kodning natijasini tushuntiring. Nima uchun `obj2` ning o'zgarishi `obj1` ga ta'sir qiladi?

// ```javascript
// let obj1 = { age: 25 };
// let obj2 = obj1;
// obj2.age = 30;

// console.log(obj1.age); // ?
// console.log(obj2.age); // ?
// ```

// **Javob yozish uchun joy:**

// ```
// Sizning javobingiz:
// obj1.age:
// obj2.age:
// Sabab:
// ```

// Bu kodda 41-qatorda yozilgan kod 43-qatorda o'zgarilyapdi ikkala age ham 30 teng sababi, heapda bulaning adress manzili bir xilligi sababli

// ---

// ## Savol 4: Primitive qiymatlar nusxalash

// **Savol:** Quyidagi kodda nima bo'ladi? `num2` ning o'zgarishi `num1` ga ta'sir qiladimi?

// ```javascript
// let num1 = 100;
// let num2 = num1;
// num2 = 200;

// console.log(num1); // ?
// console.log(num2); // ?
// ```

// **Javob yozish uchun joy:**

// ```
// Sizning javobingiz:
// num1:
// num2:
// Ta'sir qiladimi:
// Sabab:
// ```

// ## Sababi: primitive qiymatlar nusxa orqali uzatiladi, shuning uchun num2 o‘zgarsa ham num1 ga ta’sir qilmaydi.

// ## Savol 5: Function parametrlari

// **Savol:** Quyidagi kodda nima bo'ladi? Function ichida object o'zgarishi tashqaridagi object'ga ta'sir qiladimi?

// ```javascript
// let person = { name: "Ali" };

// function changeName(obj) {
//   obj.name = "Vali";
// }

// changeName(person);
// console.log(person.name); // ?
// ```

// **Javob yozish uchun joy:**

// ```
// Sizning javobingiz:
// person.name: Vali
// Ta'sir qiladimi: Ha
// Sabab: Object reference orqali uzatiladi, shuning uchun function ichida obyektning o‘zi o‘zgartirilsa, tashqaridagi obyekt ham o‘zgaradi.
// ```

// ---

// ## Savol 6: Array nusxalash

// **Savol:** Quyidagi kodda `arr2` ning o'zgarishi `arr1` ga ta'sir qiladimi? Nima uchun?

// ```javascript
// let arr1 = [1, 2, 3];
// let arr2 = arr1;
// arr2.push(4);

// console.log(arr1); // ?
// console.log(arr2); // ?
// ```

// **Javob yozish uchun joy:**

// ```
// Sizning javobingiz:
// arr1: [1, 2, 3, 4]
// arr2: [1, 2, 3, 4]
// Ta'sir qiladimi: Ha
// Sabab: Array object hisoblanadi va reference manzil orqali uzatiladi, shuning uchun arr2 da o‘zgarish kiritilsa, arr1 ham o‘zgartiriladi.
// ```

// ---

// ## Savol 7: Nested object

// **Savol:** Quyidagi kodda nima bo'ladi? `person2` ning address'ini o'zgartirish `person1` ga ta'sir qiladimi?

// ```javascript
// let person1 = {
//   name: "Ali",
//   address: {
//     city: "Toshkent",
//   },
// };

// let person2 = person1;
// person2.address.city = "Samarqand";

// console.log(person1.address.city); // ?
// console.log(person2.address.city); // ?
// ```

// **Javob yozish uchun joy:**

// ```
// Sizning javobingiz:
// person1.address.city: Samarqand
// person2.address.city: Samarqand
// Ta'sir qiladimi: Ha
// Sabab: person1 va person2 bir xil object reference’ga ega, shuning uchun ichki (nested) object        O'zgartirilsa, ikkalasiga ham ta’sir qiladi.
// ```

// ---

// ## Savol 8: To'g'ri nusxalash

// **Savol:** Object'ni to'g'ri nusxalash uchun qanday usullar mavjud? Kamida 2 ta usulni yozing va misol bering.

// **Javob yozish uchun joy:**

// ```
// Sizning javobingiz:

// 1-usul: Shallow copy 
// Kod misoli:
// let obj1 = { name: "Ali", age: 25 };
// let obj2 = Object.assign({}, obj1);

// 2-usul: Spread operator (...)
// Kod misoli:
// let obj1 = { name: "Ali", age: 25 };
// let obj2 = { ...obj1 };

// Qachon ishlatiladi:
// Shallow copy kerak bo‘lganda faqat birinchi darajadagi property’larni nusxalash kerak bo‘lganda ishlatiladi. Nested object bo‘lsa, ular reference orqali qoladi va alohida nusxa olinmaydi. Deep copy kerak bo‘lsa, JSON yoki boshqa metodlar ishlatiladi.
// ```

// ---

// ## Qo'shimcha Ma'lumot (O'quvchilar uchun yordam)

// ### Stack nima?

// - Stack - oddiy qiymatlar (primitive types) saqlanadigan joy
// - Tez ishlaydi
// - O'lchami cheklangan
// - LIFO (Last In First Out) prinsipi bilan ishlaydi

// **Primitive types (Stack'da saqlanadi):**

// - Number: `let num = 10;`
// - String: `let str = "Salom";`
// - Boolean: `let flag = true;`
// - Undefined: `let x;`
// - Null: `let y = null;`

// ### Heap nima?

// - Heap - murakkab qiymatlar (reference types) saqlanadigan joy
// - Stack'ga nisbatan sekinroq
// - Katta hajmdagi ma'lumotlarni saqlash mumkin

// **Reference types (Heap'da saqlanadi):**

// - Object: `let obj = { name: "Ali" };`
// - Array: `let arr = [1, 2, 3];`
// - Function: `function test() { }`

// ### Muhim eslatmalar

// 1. **Primitive** - qiymatning o'zi nusxalanadi
// 2. **Reference** - faqat manzil (link) nusxalanadi
// 3. **Shallow copy** - faqat birinchi darajani nusxalaydi
// 4. **Deep copy** - barcha darajalarni nusxalaydi
