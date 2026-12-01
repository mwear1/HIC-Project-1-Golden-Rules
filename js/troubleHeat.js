const heat1Select = document.querySelector("#cleanHeat");
const heat2Select = document.querySelector("#fixHeat");
let heat1 = document.getElementById("heat1");
let heat2 = document.getElementById("heat2");

heat1Select.addEventListener("change", selectQuestion);
heat2Select.addEventListener("change", selectQuestion);

function troubleshootHeat(){
    heat1.style.display = "block";
    
    const selectedHeat1 = heat1Select.value;
    const selectedHeat2 = heat2Select.value;

    if (selectedHeat1 === "yes"){
        fail.style.display = "block";
        
    }
    if (selectedHeat1 === "no"){
        heat2.style.display = "block";
        
        if (selectedHeat2 === "yes"){
            success.style.display = "block";
            
        }
        if (selectedHeat2 === "no"){
            fail.style.display = "block";
            
        }
    }
}