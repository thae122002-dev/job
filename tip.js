function calculateTip( ){
    let bill=Number(document.getElementById("bill").value);
    let tip=Number(document.getElementById("tip").value);
    let people=Number(document.getElementById("people").value);
    if(bill=="" || tip =="" || people==" "){
        alert("Please fill all fields");
        return;
    }
    let tipAmount=(bill * tip )/100;
    let total= bill +  tipAmount;
    let perPerson= total / people;
    document.getElementById("tt").innerHTML="$"+tipAmount.toFixed(2);
    document.getElementById("total").innerHTML="$"+total.toFixed(2);
    document.getElementById("pp").innerHTML="$"+perPerson.toFixed(2);
}