let text= "Javascript is a powerfull laungage";
let vowels ="aeiouAEIOU";
let vcnt=0;
let ccnt=0;


for(let i=0;i<text.length;i++){
    if(/[a-zA-z]/.test(text[i])){
        if(vowels.includes(text[i])){
            vcnt++;
        }
        else ccnt++;
            
    }
}
console.log("Vowels: "+vcnt);
console.log("Consonants: "+ccnt);