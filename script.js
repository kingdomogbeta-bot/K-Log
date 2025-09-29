function start() {
    let weight = document.getElementById("weight").value
    let DestinationZone = document.getElementById("DestinationZone").value;
    let isExpressDelivery = document.getElementById("isExpressDelivery").checked;

    let basecost = 2000;
  
if (DestinationZone === "abeokuta"){
     basecost += 5000;   console.log("The total shipping cost for your" + weight + "kg" + "package to Zone" + DestinationZone + "is" + "N" + basecost)
} else if (DestinationZone === "lagos") {
    basecost += 1000;  console.log("The total shipping cost for your" + weight + "kg" + "package to Zone" + DestinationZone + "is" + "N" + basecost)
} else if (DestinationZone === "ibadan") {
    basecost += 3000;  console.log("The total shipping cost for your" + weight + "kg" + "package to Zone" + DestinationZone + "is" + "N" + basecost)
}
console.log("basecost",basecost);
  console.log("weight =",weight); 
  console.log("DestinationZone =", DestinationZone)
  console.log("isExpressDelivery =",isExpressDelivery)

if (weight => 9) {
    basecost += 1500;
} console.log("The total shipping cost for your" + weight + "kg" + "package to Zone" + DestinationZone + "is" + "N" + basecost)
   
if (isExpressDelivery) {
    basecost * 5;
}

document.getElementById ("answer").innerText ="The total shipping cost for your" + weight + "kg" + "package to Zone" + DestinationZone + "is" + "N" + basecost;
}
