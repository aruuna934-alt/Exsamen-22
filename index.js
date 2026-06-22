let inp = document.getElementById("inp");
let btn = document.getElementById("btn");
let result = document.getElementById("result");

btn.onclick = function(){

  let value = Number(inp.value);

  if(value > 10){

    result.innerHTML = "Ондон чоң";

    result.style.background = "green";

    result.style.borderRadius = "30px";

  }

  else if(value > 5){

    result.innerHTML = "Бештен чоң";

    result.style.background = "blue";

    result.style.borderRadius = "50%";

  }

  else{

    result.innerHTML = "Бештен кичине";

    result.style.background = "red";

    result.style.borderRadius = "0";

  }

}





let miniInp = document.getElementById("miniInp");

let miniBtn = document.getElementById("miniBtn");

let miniText = document.getElementById("miniText");

miniBtn.onclick = function(){

  miniText.innerHTML = "Салам " + miniInp.value;

  miniInp.value = "";

}