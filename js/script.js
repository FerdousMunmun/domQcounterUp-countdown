 let minusBtn = document.getElementById("minusBtn");

let plusBtn = document.getElementById("plusBtn");
 let result = document.getElementById("result");

plusBtn.addEventListener("click",() => {
   
    if (result.innerText<=9){
         result.innerText++;

    }
      else{
        alert(" Pluscountdown over")
    }
   
}); 


minusBtn.addEventListener("click",() => {
  
     if (result.innerText>=1){
         result.innerText--;

    }
     else{
        alert("Minuscountdown over")
    }
}); 


// CounterUp

let heading = document.querySelectorAll(".heading");

// console.log(heading) 


const arr = Array.from(heading);
// console.log(arr);

arr.map((item)=>{
    // console.log(item.dataset.a);
    let counter = 0;
    function count () {
        counter++;
        item.innerText = counter;
        if (counter == item.dataset.number){
            clearInterval(stop);
        }
    }










    let stop = setInterval(function() {
        count();
    }, 1000/item.dataset.number);
});

