// ===========================
// SOUNDS
// ===========================

const keypadSound = new Audio("assets/sounds/keypad.mp3");
keypadSound.volume = 0.25;

const errorSound = new Audio("assets/sounds/error.mp3");
errorSound.volume = 0.35;

const successSound = new Audio("assets/sounds/success.mp3");
successSound.volume = 0.4;

const waxSound = new Audio("assets/sounds/wax.mp3");
waxSound.volume = 0.45;

const flowerSound = new Audio("assets/sounds/flowers.mp3");
flowerSound.volume = 0.45;



function playKeypadSound(){

    keypadSound.currentTime = 0;
    keypadSound.play();

}


function playWaxSound(){

    waxSound.currentTime = 0;
    waxSound.play();

}


function playFlowerSound(){

    flowerSound.currentTime = 0;
    flowerSound.play();

}





// ===========================
// PASSWORD SYSTEM
// ===========================


let enteredCode = "";



function pressKey(number){


    if(enteredCode.length >= 4) return;


    playKeypadSound();


    enteredCode += number;


    updateHearts();



    if(enteredCode.length === 4){



        if(enteredCode === "0224"){



            successSound.currentTime = 0;
            successSound.play();



            setTimeout(()=>{


                const passwordPage =
                document.getElementById("passwordPage");


                const envelopePage =
                document.getElementById("envelopePage");



                passwordPage.style.opacity="0";



                setTimeout(()=>{


                    passwordPage.style.display="none";


                    envelopePage.style.display="flex";


                    void envelopePage.offsetWidth;


                    envelopePage.style.opacity="1";



                    document
                    .querySelector(".envelope-image")
                    .classList.add("show");



                },600);



            },200);




        }else{


            errorSound.currentTime=0;
            errorSound.play();



            setTimeout(()=>{


                enteredCode="";

                updateHearts();



            },500);



        }

    }

}





function deleteKey(){


    enteredCode =
    enteredCode.slice(0,-1);


    updateHearts();


}




function updateHearts(){


    const hearts =
    document.querySelectorAll(".heart-slot");



    hearts.forEach((heart,index)=>{


        if(index < enteredCode.length){

            heart.innerHTML="❤️";

        }else{

            heart.innerHTML="";

        }


    });


}







// ===========================
// OPEN ENVELOPE
// ===========================


function openEnvelope(){


    playWaxSound();



    const wax =
    document.getElementById("waxSeal");



    wax.style.pointerEvents="none";


    wax.style.opacity="0";



    setTimeout(()=>{


        playFlowerSound();


        createFlowerExplosion();



    },300);



}

// ===========================
// FLOWER TRANSITION
// ===========================

function createFlowerExplosion(){

    const container = document.getElementById("flowerBurst");

    container.innerHTML="";

    const flowers=[
        "assets/flowers/rose1.png",
        "assets/flowers/rose2.png",
        "assets/flowers/rose3.png",
        "assets/flowers/rose4.png"
    ];


    const wax=document.getElementById("waxSeal");
    const rect=wax.getBoundingClientRect();


    const centerX=rect.left + rect.width/2;
    const centerY=rect.top + rect.height/2;


    let count=0;


    const interval=setInterval(()=>{


        const flower=document.createElement("img");


        flower.src=
        flowers[Math.floor(Math.random()*flowers.length)];


        flower.className="flower-particle";


        flower.style.left=centerX+"px";
        flower.style.top=centerY+"px";


        let angle=count*0.35;

        let radius=count*18;


        flower.style.setProperty(
            "--tx",
            Math.cos(angle)*radius+"px"
        );


        flower.style.setProperty(
            "--ty",
            Math.sin(angle)*radius+"px"
        );


        flower.style.width=
        (130+Math.random()*120)+"px";


        container.appendChild(flower);


        count++;



        if(count>=250){


            clearInterval(interval);


            setTimeout(()=>{


                createFlowerWall();


            },500);


        }



    },12);

}







// ===========================
// FULL FLOWER WALL
// ===========================


function createFlowerWall(){


    const container =
    document.getElementById("flowerBurst");


    container.innerHTML="";


    container.classList.add("flower-wall");



    const flowers=[

        "assets/flowers/rose1.png",
        "assets/flowers/rose2.png",
        "assets/flowers/rose3.png",
        "assets/flowers/rose4.png"

    ];



    // COVER SCREEN SIZE

    const flowerSize = 200;

    const cols =
    Math.ceil(window.innerWidth / (flowerSize * 0.55));


    const rows =
    Math.ceil(window.innerHeight / (flowerSize * 0.55));




    for(let y=0; y<rows; y++){


        for(let x=0; x<cols; x++){


            const flower =
            document.createElement("img");


            flower.src =
            flowers[
            Math.floor(Math.random()*flowers.length)
            ];



            flower.className =
            "wall-flower";



            flower.style.width =
            flowerSize+"px";



            flower.style.left =
            (x * flowerSize * 0.55)+"px";



            flower.style.top =
            (y * flowerSize * 0.55)+"px";



            flower.style.animationDelay =
            Math.random()*0.5+"s";



            container.appendChild(flower);


        }

    }




    setTimeout(()=>{


        revealNextPage();


    },2000);



}

// ===========================
// CENTER OPENING REVEAL
// ===========================


function revealNextPage(){


    const about=document.getElementById("aboutPage");

    const container=document.getElementById("flowerBurst");



    about.style.display="flex";

    about.style.opacity="1";



    // create hole in middle

    container.classList.add("flower-opening");



    setTimeout(()=>{


        document
        .getElementById("envelopePage")
        .style.display="none";



        container.innerHTML="";


        container.classList.remove(
            "flower-wall",
            "flower-opening"
        );



    },1800);



}