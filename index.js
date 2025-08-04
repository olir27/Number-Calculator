function addition(a,b) {
      return a+b;

    
}

function subraction(a,b) {
    return a-b;

}

function Multiplication(a,b){
    return a*b;

}

function Division(a,b){
    return a/b;

}



function main(callBack){
    const Enname = parseFloat(document.getElementById("ename").value);
    const nameee = parseFloat(document.getElementById("namee").value);


    const result = callBack(Enname,nameee);

    document.getElementById("result").innerHTML="your Result " + result;
    
}



    
    
    
    
    
    
