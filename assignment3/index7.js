const student = [
    {name:"Fahad", scores:[90,86,57]},
    {name:"dopa", scores:[67,78,88]},
    {name:"safa", scores:[45,56,67]},
    {name:"mopa", scores:[78,87,89]},
    {name:"kaka", scores:[23,45,67]},   
];


const res = student.map(student=>{
    const total = student.scores.reduce((sum,score)=>sum+score,0);
    const avg = total/student.scores.length;
    return {name:student.name, average:avg};        
})

console.log(res);