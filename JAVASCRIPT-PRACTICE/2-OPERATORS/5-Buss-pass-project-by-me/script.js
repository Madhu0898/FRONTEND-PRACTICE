const seatAvailable = document.getElementById("seatAvailable");
const AgeAbove50 = document.getElementById("ageAbove50");
const hasAadhar = document.getElementById("hasAadhar");
const checkButton = document.getElementById("checkStatus");
const passengerStatus = document.getElementById("status");

checkButton.addEventListener("click",function(){
    let isSeatAvailable = seatAvailable.checked;
    let isAgeAbove50 = AgeAbove50.checked;
    let hasAadharCard = hasAadhar.checked;
    console.log(isSeatAvailable,isAgeAbove50,hasAadharCard);

let feedback;


if(isSeatAvailable){
    console.log("Seat is Available.");
    feedback = "Seat is Available"

    

    if(isAgeAbove50){
    console.log("Aged above 50.");
    feedback = feedback + ", Aged is above 50"

    

    if(hasAadharCard){
    console.log("Has Adharcard.");
    feedback = feedback + ", Has Adharcard."
    let confirmMSg = confirm("Are you sure do you want to come inside?");


    console.log("conformMsg", confirmMSg);
    if(confirmMSg){
        alert("Please open the door.")
    }

    }else{
        console.log("but You didn't have AdharCard.");
        //passengerStatus.textContent = "Seat is Available, aged above 50, but You didn't have AdharCard.";
        feedback = feedback + ",  but You didn't have AdharCard."
    }


}else{
console.log("but your age is below 50.");
//passengerStatus.textContent = "Seat is Available but your age is below 50.";
feedback = feedback + ", but your age is below 50."
}

}else{
    console.log("Seat is Not Available.");
    //passengerStatus.textContent = "Seat is Not Available."
    feedback = "Seat is Not Available."


}

passengerStatus.textContent = feedback;
});


//===============================================================================











//console.log(ISseatAvailable, IsAgeAbove50, hasAdharCardAdharCard);