function getObjectKeys(obj) {
  return Object.keys(obj);
}
const sampleObject = {
  firstName: "John",
  lastName: "Doe",
  age: 30
};
console.log(getObjectKeys(sampleObject));