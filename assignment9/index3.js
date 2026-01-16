function modifyArray(arr) {
  arr.push("New Item");
  arr.pop();
  return arr;
}
console.log(modifyArray(["Item1", "Item2", "Item3"]));