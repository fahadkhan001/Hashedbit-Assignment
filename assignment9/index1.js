function scopeExample() {
  var a = 10;
  let b = 20;
  const c = 30;

  if (true) {
    var x = 1;
    let y = 2;
    const z = 3;
  }

  console.log(a); // ✅ 10
  console.log(b); // ✅ 20
  console.log(c); // ✅ 30

  console.log(x); // ✅ 1 (function scoped)
  // console.log(y); ❌ Error (block scoped)
  // console.log(z); ❌ Error (block scoped)
}
scopeExample();