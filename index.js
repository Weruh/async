// console.log('1: sync start');
// setTimeout(() => console.log('2: setTimeout (macrotask)'), 0);
// Promise.resolve().then(() => console.log('3: promise.then (microtask)'));
// queueMicrotask(() => console.log('4: queueMicrotask'));
// console.log('5: sync end');


// console.log("1: start");
// setTimeout(() => console.log("2: timeout fired"), 1000);
// console.log("3: end");

// function fetchUserMock(id) {

// console.log("right now")
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (id > 0) resolve({ id, name: "Ada" });
//       else reject(new Error("Invalid id"));
//     }, 10000);
//   });
// }

// fetchUserMock(1)
//   .then(user => console.log("Got:", user))
//   .catch(err => console.error("Failed:", err.message))
//   .finally(() => console.log("Done, regardless of outcome"));



// const p = new Promise((resolve, reject) => {
//   console.log('now'); // logs instantly
//   setTimeout(() => resolve(42), 100000);
// });



// function josephine(age){
//     return new Promise((resolve, reject) => {
//         if (age > 0) resolve (
//         ( `${age}`))
//     else reject (
//         ("input is invalid")
//     )
//     })
// } josephine(21)
//  .then((age) => console.log("name:", age))
//  .catch((err) => console.log(err.message))
//  .finally(() => console.log("hello alien"))


// const numbers = [ 4,2,4,5,6,9,1]

// const clean = numbers.indexOf(1)

// console.log(clean)
