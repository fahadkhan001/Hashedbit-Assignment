const nums = [10, 20, 30, 40];

function sumArray(arr) {
  return arr.reduce((total, current) => total + current, 0);
}
console.log(sumArray(nums));