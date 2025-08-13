function findElement<T>(arr: T[], value: T): T | undefined {
  return arr.find((e) => {
    e == value;
  });
}

console.log(findElement([1, 2, 3, 4, 45], 7));
