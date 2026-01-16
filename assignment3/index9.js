function countWords(text) {
  return text.trim().split(/\s+/).length;
}

console.log(countWords("JavaScript is very easy to learn"));
