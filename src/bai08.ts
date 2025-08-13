function partialUpdate<T>(obj: T, update: Partial<T>): T {
  return { ...obj, ...update };
}

const user = { name: "Minh", age: 22, email: "minh@gmail.com" };

let update = partialUpdate(user, { age: 31 });

console.log(update);
