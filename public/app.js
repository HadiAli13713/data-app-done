let  obj = [
    {
        "Name" : "Hadi " ,
        "Full Name" : "Hadi Ali" ,
         "Father Name" : "Shahid ",
         "Gender" : "male"

    },
    {
        "Name" : "Faique " ,
        "Full Name" : "Faique Mahnood" ,
         "Father Name" : "Mahnood ",
         "Gender" : "male"

    },
    {
        "Name" : "Saif " ,
        "Full Name" : "Saif Ali Khan" ,
         "Father Name" : "Ali Khan ",
         "Gender" : "male"

    },
    {
        "Name" : "Sana " ,
        "Full Name" : "Sana Javade" ,
         "Father Name" : "Javade ",
         "Gender" : "Female"

    },
    {
        "Name" : "Maya " ,
        "Full Name" : "Maya Ali" ,
         "Father Name" : "Ali ",
         "Gender" : "Female"

    },
    {
        "Name" : "Sana " ,
        "Full Name" : "Sana safi" ,
         "Father Name" : "safi ",
         "Gender" : "Female"

    },
]
let result = document.getElementById("result")

for(var i = 0 ; i < obj.length ; i++){
result.innerHTML+= `<div>

            <h1>${obj[i].Name}</h1>
            <h2>${obj[i]["Full Name"]}</h2>
            <p>${obj[i]["Father Name"]}</p>
            <p>${obj[i]["Gender"]}</p>
            <button onclick="foo(${i},)">Click</button>
        </div>`
}
function foo(a){
    console.log(obj[a]);
    
}