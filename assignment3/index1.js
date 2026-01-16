const states=[
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',    
    'Bihar',
    'Chhattisgarh',
    'Goa',  
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jharkhand',
    'Karnataka',
    'Kerala',
    'Madhya Pradesh',
    'Maharashtra',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Odisha',
    'Punjab',
    'Rajasthan',
    'Sikkim',
    'Tamil Nadu',
    'Telangana',
    'Tripura',
    'Uttar Pradesh',
    'Uttarakhand',
    'West Bengal'
];


const filteredstates = states.filter(state=>{
    const firstchar = state.charAt(0).toLowerCase();
    return !['a','e','i','o','u'].includes(firstchar);  
});

console.log(filteredstates);



