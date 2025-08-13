function merge<T, U>(obj1: T, obj2: U) {
  return { ...obj1, ...obj2 };
}

const person = { name: "Minh", age: 22 };
const job = { title: "Data Engineer", company: "Rikker" };

let mergeObj = merge(person, job);

console.log(mergeObj);
