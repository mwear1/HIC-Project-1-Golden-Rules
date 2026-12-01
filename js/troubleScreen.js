const screen1Select = document.querySelector("#soundScreen");
const screen2Select = document.querySelector("#fixScreen");
let screen1 = document.getElementById("screen1");
let screen2 = document.getElementById("screen2");

screen1Select.addEventListener("change", selectQuestion);
screen2Select.addEventListener("change", selectQuestion);

function troubleshootScreen(){
    screen1.style.display = "block";
    
    const selectedScreen1 = screen1Select.value;
    const selectedScreen2 = screen2Select.value;

    if (selectedScreen1 === "yes"){
        fail.style.display = "block";
        
    }
    if (selectedScreen1 === "no"){
        screen2.style.display = "block";
        
        if (selectedScreen2 === "yes"){
            success.style.display = "block";
            
        }
        if (selectedScreen2 === "no"){
            fail.style.display = "block";
            
        }
    }
}