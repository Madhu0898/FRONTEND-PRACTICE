//DONE BY ME


let name = prompt("Your Good name Please?");
let seatAvailability = prompt(`Is seat available?`);

if(seatAvailability.toLowerCase() == 'yes'){
    console.log('Seat is available');
    
    let AgeAbove50 =prompt(`Is your age above 50?`);

    if(AgeAbove50.toLowerCase() == 'yes'){
    console.log('Age above 50');

    let IdProof = prompt('Do you Have  ID Proof?');

    if(IdProof.toLowerCase() == `yes`){
        console.log('Has ID-Proof');

        alert(`Welcome, Please come Inside the Bus.`);


    }
    
    else{
        console.log(`but you Don't Have ID-Proof.`)
    }

    }
    
    else{
        console.log(`but your age is below 50.`)
    }

}

else{
    console.log('Seat Not Available.')
}