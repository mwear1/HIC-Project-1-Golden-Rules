const internet1Select = document.querySelector("#powerRouter");
const internet2Select = document.querySelector("#fixRouter");
let internet1 = document.getElementById("internet1");
let internet2 = document.getElementById("internet2");

internet1Select.addEventListener("change", selectQuestion);
internet2Select.addEventListener("change", selectQuestion);

function troubleshootInternet(){
    internet1.style.display = "block";
    
    const selectedInternet1 = internet1Select.value;
    const selectedInternet2 = internet2Select.value;
    
    if (selectedInternet1 === "yes"){
        fail.style.display = "block";
        
    }
    if (selectedInternet1 === "no"){
        internet2.style.display = "block";
        
        if (selectedInternet2 === "yes"){
            success.style.display = "block";
            
        }
        if (selectedInternet2 === "no"){
            fail.style.display = "block";
            
        }
    }
}