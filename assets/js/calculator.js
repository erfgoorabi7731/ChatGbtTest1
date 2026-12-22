

const zero = document.getElementById("0");
const one = document.getElementById("1");
const two = document.getElementById("2");
const three = document.getElementById("3");
const four = document.getElementById("4");
const five = document.getElementById("5");
const six = document.getElementById("6");
const seven = document.getElementById("7");
const eight = document.getElementById("8");
const nine = document.getElementById("9");


const add = document.getElementById("+");
const minus = document.getElementById("-");
const divison = document.getElementById("/");
const multy = document.getElementById("*");
const result = document.getElementById("=");



const input = document.getElementById("input");
const clear = document.getElementById("clear");



let firstNumber = null;
let seccondNumber = null;
let operator = null;
let answer = null;


zero.addEventListener("click", function () {

    input.value += 0;

    if (operator === null) {
        firstNumber = input.value;  
    }
    else {
        seccondNumber = input.value;
    }
});

one.addEventListener("click", function () {


    input.value += 1;

    if (operator === null) {
        firstNumber = input.value;
    }
    else {
        seccondNumber = input.value;
    }
});

two.addEventListener("click", function () {

    input.value += 2;

    if (operator === null) {
        firstNumber = input.value;
    }
    else {
        seccondNumber = input.value;
    }
});

three.addEventListener("click", function () {

    input.value += 3;

    if (operator === null) {
        firstNumber = input.value;
    }
    else {
        seccondNumber = input.value;
    }
});

four.addEventListener("click", function () {

    input.value += 4;

    if (operator === null) {
        firstNumber = input.value;
    }
    else {
        seccondNumber = input.value;
    }
});

five.addEventListener("click", function () {

    input.value += 5;

    if (operator === null) {
        firstNumber = input.value;
    }
    else {
        seccondNumber = input.value;
    }
});

six.addEventListener("click", function () {

    input.value += 6;

    if (operator === null) {
        firstNumber = input.value;
    }
    else {
        seccondNumber = input.value;
    }
});

seven.addEventListener("click", function () {

    input.value += 7;

    if (operator === null) {
        firstNumber = input.value;
    }
    else {
        seccondNumber = input.value;
    }
});

eight.addEventListener("click", function () {

    input.value += 8;

    if (operator === null) {
        firstNumber = input.value;
    }
    else {
        seccondNumber = input.value;
    }
});

nine.addEventListener("click", function () {

    input.value += 9;

    if (operator === null) {
        firstNumber = input.value;
    }
    else {
        seccondNumber = input.value;
    }
});




add.addEventListener("click", function (e) {
    console.log(answer , firstNumber);
    e.preventDefault();
    operator = "+"
    input.value = "";

    if(firstNumber===null){
        firstNumber = answer;
    };

    if(seccondNumber !== null){
        firstNumber = Number(firstNumber) + Number(seccondNumber);
    }

    seccondNumber = null;

});

minus.addEventListener("click", function (e) {
    e.preventDefault();

    input.value = "";
    operator = "-";

    if(firstNumber===null){
        firstNumber = answer;
    };

    if(seccondNumber !== null){
        firstNumber = Number(firstNumber) - Number(seccondNumber);
    }

    seccondNumber = null;
});

divison.addEventListener("click", function (e) {
        e.preventDefault();

    input.value = "";
    operator = "/";
    if(firstNumber===null){
        firstNumber = answer;
    };

    if(seccondNumber !== null){
        firstNumber = Number(firstNumber) / Number(seccondNumber);
    }

    seccondNumber = null;
});

multy.addEventListener("click", function (e) {
        e.preventDefault();

    input.value = "";
    operator = "*";

    if(firstNumber===null){
        firstNumber = answer;
    };

    if(seccondNumber !== null){
        firstNumber = Number(firstNumber) * Number(seccondNumber);
    }

    seccondNumber = null;
});


document.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {

        event.preventDefault();

        if (operator === "+") {
            answer = Number(firstNumber) + Number(seccondNumber);
            input.value = answer;
        }
        else if (operator === "-") {
            answer = Number(firstNumber) - Number(seccondNumber);
            input.value = answer;
        }
        else if (operator === "/") {
            answer = Number(firstNumber) / Number(seccondNumber);
            input.value = answer;
        }
        else if (operator === "*") {
            answer = Number(firstNumber) * Number(seccondNumber);
            input.value = answer;
        }
        console.log("f:" ,firstNumber , "s:" , seccondNumber , "o:" , operator , "ans: " , answer);

        firstNumber = null;
        seccondNumber = null;
        operator = null;

        console.log("f:" ,firstNumber , "s:" , seccondNumber , "o:" , operator , "ans: " , answer);

    }
})


result.addEventListener("click" , function(e){
            e.preventDefault();

        if (operator === "+") {
            answer = Number(firstNumber) + Number(seccondNumber);
            input.value = answer;
        }
        else if (operator === "-") {
            answer = Number(firstNumber) - Number(seccondNumber);
            input.value = answer;
        }
        else if (operator === "/") {
            answer = Number(firstNumber) / Number(seccondNumber);
            input.value = answer;
        }
        else if (operator === "*") {
            answer = Number(firstNumber) * Number(seccondNumber);
            input.value = answer;
        }

        firstNumber = null;
        seccondNumber = null;
        operator = null;
})



clear.addEventListener("click", function () {

    firstNumber = null;
    seccondNumber = null;
    operator = null;
    input.value = "";
    answer = null;

})




































// const zero = document.getElementById("0"); دومین بکاپ
// const one = document.getElementById("1");
// const two = document.getElementById("2");
// const three = document.getElementById("3");
// const four = document.getElementById("4");
// const five = document.getElementById("5");
// const six = document.getElementById("6");
// const seven = document.getElementById("7");
// const eight = document.getElementById("8");
// const nine = document.getElementById("9");


// const add = document.getElementById("+");
// const minus = document.getElementById("-");
// const divison = document.getElementById("/");
// const multy = document.getElementById("*");
// const result = document.getElementById("=");



// const input = document.getElementById("input");
// const clear = document.getElementById("clear");



// let firstNumber = null;
// let seccondNumber = null;
// let operator = null;
// let answer = null;


// zero.addEventListener("click", function () {

//     input.value += 0;

//     if (operator === null) {
//         firstNumber = input.value;  
//     }
//     else {
//         seccondNumber = input.value;
//     }
// });

// one.addEventListener("click", function () {


//     input.value += 1;

//     if (operator === null) {
//         firstNumber = input.value;
//     }
//     else {
//         seccondNumber = input.value;
//     }
// });

// two.addEventListener("click", function () {

//     input.value += 2;

//     if (operator === null) {
//         firstNumber = input.value;
//     }
//     else {
//         seccondNumber = input.value;
//     }
// });

// three.addEventListener("click", function () {

//     input.value += 3;

//     if (operator === null) {
//         firstNumber = input.value;
//     }
//     else {
//         seccondNumber = input.value;
//     }
// });

// four.addEventListener("click", function () {

//     input.value += 4;

//     if (operator === null) {
//         firstNumber = input.value;
//     }
//     else {
//         seccondNumber = input.value;
//     }
// });

// five.addEventListener("click", function () {

//     input.value += 5;

//     if (operator === null) {
//         firstNumber = input.value;
//     }
//     else {
//         seccondNumber = input.value;
//     }
// });

// six.addEventListener("click", function () {

//     input.value += 6;

//     if (operator === null) {
//         firstNumber = input.value;
//     }
//     else {
//         seccondNumber = input.value;
//     }
// });

// seven.addEventListener("click", function () {

//     input.value += 7;

//     if (operator === null) {
//         firstNumber = input.value;
//     }
//     else {
//         seccondNumber = input.value;
//     }
// });

// eight.addEventListener("click", function () {

//     input.value += 8;

//     if (operator === null) {
//         firstNumber = input.value;
//     }
//     else {
//         seccondNumber = input.value;
//     }
// });

// nine.addEventListener("click", function () {

//     input.value += 9;

//     if (operator === null) {
//         firstNumber = input.value;
//     }
//     else {
//         seccondNumber = input.value;
//     }
// });




// add.addEventListener("click", function (e) {
//     console.log(answer , firstNumber);
//     e.preventDefault();
//     operator = "+"
//     input.value = "";

//     if(firstNumber===null){
//         firstNumber = answer;
//     }


// });

// minus.addEventListener("click", function (e) {
//     e.preventDefault();

//     input.value = "";
//     operator = "-";

//     if(firstNumber===null){
//         firstNumber = answer;
//     }
// });

// divison.addEventListener("click", function (e) {
//         e.preventDefault();

//     input.value = "";
//     operator = "/";
//     if(firstNumber===null){
//         firstNumber = answer;
//     }
// });

// multy.addEventListener("click", function (e) {
//         e.preventDefault();

//     input.value = "";
//     operator = "multy";
//     if(firstNumber===null){
//         firstNumber = answer;
//     }
// });


// document.addEventListener("keydown", function (event) {
//     if (event.key === "Enter") {

//         event.preventDefault();

//         if (operator === "+") {
//             answer = Number(firstNumber) + Number(seccondNumber);
//             input.value = answer;
//         }
//         else if (operator === "-") {
//             answer = Number(firstNumber) - Number(seccondNumber);
//             input.value = answer;
//         }
//         else if (operator === "/") {
//             answer = Number(firstNumber) / Number(seccondNumber);
//             input.value = answer;
//         }
//         else if (operator === "*") {
//             answer = Number(firstNumber) * Number(seccondNumber);
//             input.value = answer;
//         }
//         console.log("f:" ,firstNumber , "s:" , seccondNumber , "o:" , operator , "ans: " , answer);

//         firstNumber = null;
//         seccondNumber = null;
//         operator = null;

//         console.log("f:" ,firstNumber , "s:" , seccondNumber , "o:" , operator , "ans: " , answer);

//     }
// })


// result.addEventListener("click" , function(e){
//             e.preventDefault();

//         if (operator === "+") {
//             answer = Number(firstNumber) + Number(seccondNumber);
//             input.value = answer;
//         }
//         else if (operator === "-") {
//             answer = Number(firstNumber) - Number(seccondNumber);
//             input.value = answer;
//         }
//         else if (operator === "/") {
//             answer = Number(firstNumber) / Number(seccondNumber);
//             input.value = answer;
//         }
//         else if (operator === "*") {
//             answer = Number(firstNumber) * Number(seccondNumber);
//             input.value = answer;
//         }

//         firstNumber = null;
//         seccondNumber = null;
//         operator = null;
// })



// clear.addEventListener("click", function () {

//     firstNumber = null;
//     seccondNumber = null;
//     operator = null;
//     input.value = "";
//     answer = null;

// })


























/*

// numbers

const one = document.getElementById("1");
const two = document.getElementById("2");
const three = document.getElementById("3");
const four = document.getElementById("4");
const five = document.getElementById("5");
const six = document.getElementById("6");
const seven = document.getElementById("7");
const eight = document.getElementById("8");
const nine = document.getElementById("9");
const zero = document.getElementById("0");

// operators
const add = document.getElementById("+");
const minus = document.getElementById("-");
const divison = document.getElementById("/");
const multy = document.getElementById("*");




const clear = document.getElementById("clear");
const input = document.getElementById("input");


let firstNumber = "";
let seccondNumber = "";
let operator = "";
let answer = 0;



// Number-listener

zero.addEventListener("click", function (event) {

    // console.log("ZERO CLICKED");
    // console.log("Event type:", event.type);
    // console.log("Event detail:", event.detail);
    // console.log("Active element:", document.activeElement);

    input.value += 0;
    if (operator === "") {

        firstNumber = input.value;

        // you can use answer for new operator
         if(answer !== 0){
            answer += 0;
        };

        // console.log("fnum:", firstNumber);
    }
    else {
        seccondNumber = input.value;
        // console.log("secnum:", seccondNumber);
    }
});

one.addEventListener("click", function () {

    // console.log("ONE CLICKED");

    input.value += 1;

    if (operator === "") {

        firstNumber = input.value;

        // you can use answer for new operator
         if(answer !== 0){
            answer += 1;
        };

        // console.log("fnum:", firstNumber);
    }
    else {
        seccondNumber = input.value;


        // console.log("secnum:", seccondNumber);
    }
});

two.addEventListener("click" , function(){

    input.value+=2;

    if(operator === ""){
        firstNumber = input.value;
        
        // you can use answer for new operator
         if(answer !== 0){
            answer += 2;
        };
        
    }
    else{
        seccondNumber = input.value;
    }
})

three.addEventListener("click" , function(){

    input.value += 3;

    if(operator === ""){
        firstNumber = input.value;
        
        // you can use answer for new operator
         if(answer !== 0){
            answer += 3;
        };
        
    }
    else{
        seccondNumber = input.value;
    }
})

four.addEventListener("click" , function(){

    input.value += 4;

    if(operator === ""){
        firstNumber = input.value;
        
        // you can use answer for new operator
         if(answer !== 0){
            answer += 4;
        };
        
    }
    else{
        seccondNumber = input.value;
    }
})

five.addEventListener("click" , function(){

    input.value += 5;

    if(operator === ""){
        firstNumber = input.value;
        
        // you can use answer for new operator
         if(answer !== 0){
            answer += 5;
        };
        
    }
    else{
        seccondNumber = input.value;
    }
})

six.addEventListener("click" , function(){

    input.value += 6;

    if(operator === ""){
        firstNumber = input.value;
        
        // you can use answer for new operator
         if(answer !== 0){
            answer += 6;
        };
        
    }
    else{
        seccondNumber = input.value;
    }
})

seven.addEventListener("click" , function(){

    input.value += 7;

    if(operator === ""){
        firstNumber = input.value;
        
        // you can use answer for new operator
         if(answer !== 0){
            answer += 7;
        };
        
    }
    else{
        seccondNumber = input.value;
    }
})

eight.addEventListener("click" , function(){

    input.value += 8;

    if(operator === ""){
        firstNumber = input.value;
        
        // you can use answer for new operator
         if(answer !== 0){
            answer += 8;
        };
        
    }
    else{
        seccondNumber = input.value;
    }
})

nine.addEventListener("click" , function(){

    input.value += 9;

    if(operator === ""){
        firstNumber = input.value;
        
        // you can use answer for new operator
         if(answer !== 0){
            answer += 9;
        };
        
    }
    else{
        seccondNumber = input.value;
    }
})





// operator-Listener  

add.addEventListener("click", function () {

    // console.log("add CLICKED");

    input.value = "";

    operator = "+";

    if(answer!==0){
        firstNumber = answer;

        // console.log("checkValue:" , firstNumber , answer);
    }
})

minus.addEventListener("click" , function(){
    input.value = "";
    operator = "-";
    if(answer !==0){
        firstNumber = answer;
    }
})

divison.addEventListener("click" , function(){
    input.value = "";
    operator = "/";
    if(answer !==0){
        firstNumber = answer;
    }
})

multy.addEventListener("click" , function(){
    input.value = "";
    operator = "*";
    if(answer !==0){
        firstNumber = answer;
    }
})



                                    // EnterListener
document.addEventListener("keydown", function (event) {

    // console.log("ENTER PRESSED");

    if (event.key === "Enter") {

        event.preventDefault();

        if (operator === "+") {
            answer = Number(firstNumber) + Number(seccondNumber);

            input.value = answer ;
        }

        else if (operator === "-") {
            answer = Number(firstNumber) - Number(seccondNumber);

            input.value = answer ;
        }

        else if (operator === "/") {
            answer = Number(firstNumber) / Number(seccondNumber);

            input.value = answer ;
        }
        
        else if (operator === "*") {
            answer = Number(firstNumber) * Number(seccondNumber);

            input.value = answer ;
        }

        firstNumber = "";
        seccondNumber = "";
        operator = "";

        //     console.log("AFTER CALCULATION:", {
    //     firstNumber,
    //     seccondNumber,
    //     answer,
    //     inputValue: input.value
        // });
    }
})


clear.addEventListener("click", function () {

    firstNumber = "";
    seccondNumber = "";
    operator = "";
    answer = 0;
    input.value = "";
});

*/