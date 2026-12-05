// we have to access elements of html using JS , so we will able to track changes in it



// STEP1: BOXES AND BUTTON PAKADNA
let newGamebtn= document.querySelector("#newbtn"); // "New Game" button ko pakad liya
let boxes = document.querySelectorAll(".box"); // saare 9 boxes ko select kiya
let resetbtn= document.querySelector("#reset"); // "reset" button ko bhi select kiya
let msgcontainer = document.querySelector(".msg-container");
let winnerMsg= document.querySelector("#msg"); //
let turnO= true; // playerX and playerO , Game start hoga "O" se


// STEP2: WINNING PATTERNS BANANA
const winPatterns= [
  [0,1,2], //row 1
  [3,4,5], //row 2
  [6,7,8], //row 3
  [0,3,6], //column 1
  [1,4,7], //column 2
  [2,5,8], //column 3
  [0,4,8], //diagonal 1
  [2,4,6], //diagonal 2
];

// STEP3: BOX CLICK EVENT
boxes.forEach((box) => {                    // sabhi 9 boxes par eventlistner add karne ke liye
  box.addEventListener( "click" , () => {   // Jab bhi kisi box par click ho
      if(turnO===true) {                    // agar O ka turn hai ( turnO true hai )
      box.innerText="O"                     // toh click kiye hue box ke andar "O" likh do
      turnO=false;                          // ab next turn X ka hoga
    } else {                                 
      box.innerText="X";                    // Agar turnO false hai matlab X ka turn hai toh box me "X" likh do
      turnO=true;                           // ab next turn O ka ho jayga
    }
    box.disabled= true;                     // ek baar click hone ke baad box disabled ho jayga
    checkWinner();                          // har move ke baad check karo winner hai ya nahi
  }) 
})


// STEP4: WINNER CHECK FUNCTION 
// Yeh function check karega ki koi player Jeeta hai ya nhi
const checkWinner = () => {
   for (let pattern of winPatterns) { // for of loop har pattern ko ek ek karke check karega
    let pos1val= boxes [ pattern[0]].innerText; //pattern[0] matlab pattern ka pehela number
    let pos2val= boxes [ pattern[1]].innerText; //pattern ka second number
    let pos3val= boxes [ pattern[2]].innerText;
    if (pos1val != "" && pos2val != "" && pos3val!= "" ) {
     if (pos1val === pos2val && pos2val=== pos3val)  {
      console.log("Winner", pos1val);
      showWinner(pos1val);
    }
   }
  }
};


//
const showWinner = (winner) => {
  winnerMsg.innerText= `congratulations , winner is ${winner}`;
  msgcontainer.classList.remove("hidden");
  disableBoxes();
}



//
const resetGame= () => {
  turnO=true;
  enableBoxes();
  msgcontainer.classList.add("hidden");

}


//
const disableBoxes = () => {
  for (let box of boxes) {
     box.disabled = true;
  }
}


//
const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled=false; 
    box.innerText="";
}
}


newGamebtn.addEventListener("click" , resetGame);
resetbtn.addEventListener("click" , resetGame);
