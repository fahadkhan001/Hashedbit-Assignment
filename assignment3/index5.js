function correctword(sentence, wrong, correct){
    return sentence.replace(wrong, correct);
}
console.log(correctword("I hav a dreem", "dreem", "dream"));