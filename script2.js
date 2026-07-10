// ===============================
// Mobile Navigation
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if(navLinks.classList.contains("active")){
        menuBtn.innerHTML='<i class="fa-solid fa-xmark"></i>';
    }else{
        menuBtn.innerHTML='<i class="fa-solid fa-bars"></i>';
    }
});

document.querySelectorAll(".nav-links a").forEach(link=>{
    link.addEventListener("click",()=>{
        navLinks.classList.remove("active");
        menuBtn.innerHTML='<i class="fa-solid fa-bars"></i>';
    });
});

// ===============================
// Sticky Header
// ===============================

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>60){
        header.style.background="rgba(15,23,42,.95)";
        header.style.boxShadow="0 5px 20px rgba(0,0,0,.4)";
    }
    else{
        header.style.background="rgba(15,23,42,.75)";
        header.style.boxShadow="none";
    }

});

// ===============================
// Scroll Reveal Animation
// ===============================

const revealElements=document.querySelectorAll(
".about,.skills,.education,.projects,.contact,.skill-card,.project-card,.box"
);

function reveal(){

    revealElements.forEach(item=>{

        const top=item.getBoundingClientRect().top;
        const windowHeight=window.innerHeight;

        if(top<windowHeight-120){

            item.style.opacity="1";
            item.style.transform="translateY(0)";

        }

    });

}

revealElements.forEach(item=>{

    item.style.opacity="0";
    item.style.transform="translateY(70px)";
    item.style.transition=".8s";

});

window.addEventListener("scroll",reveal);

reveal();

// ===============================
// Active Navigation
// ===============================

const sections=document.querySelectorAll("section");
const navItems=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-150;

        if(pageYOffset>=sectionTop){
            current=section.getAttribute("id");
        }

    });

    navItems.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")=="#"+current){
            link.classList.add("active");
        }

    });

});

// ===============================
// Smooth Scroll
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});

// ===============================
// Typing Effect
// ===============================

const text="B.Tech CSE Student";

const typing=document.querySelector(".hero-left h2");

let i=0;

typing.innerHTML="";

function typeWriter(){

if(i<text.length){

typing.innerHTML+=text.charAt(i);

i++;

setTimeout(typeWriter,90);

}

}

typeWriter();

// ===============================
// Scroll To Top Button
// ===============================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.bottom="30px";
topBtn.style.right="30px";
topBtn.style.width="50px";
topBtn.style.height="50px";
topBtn.style.border="none";
topBtn.style.borderRadius="50%";
topBtn.style.background="#3b82f6";
topBtn.style.color="#fff";
topBtn.style.fontSize="22px";
topBtn.style.cursor="pointer";
topBtn.style.display="none";
topBtn.style.zIndex="1000";
topBtn.style.boxShadow="0 5px 20px rgba(0,0,0,.3)";
topBtn.style.transition=".3s";

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

// ===============================
// Contact Form
// ===============================

const form=document.querySelector("form");

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thank you! Your message has been sent successfully.");

form.reset();

});

// ===============================
// Hero Image Hover Effect
// ===============================

const heroImage=document.querySelector(".hero-right img");

heroImage.addEventListener("mousemove",()=>{

heroImage.style.transform="scale(1.05) rotate(2deg)";

});

heroImage.addEventListener("mouseleave",()=>{

heroImage.style.transform="scale(1) rotate(0deg)";

});

// ===============================
// Project Buttons
// ===============================

document.querySelectorAll(".project-card button").forEach(btn=>{

btn.addEventListener("click",()=>{

alert("Project details will be added soon.");

});

});

// ===============================
// Welcome Message
// ===============================

window.onload=()=>{

console.log("Portfolio Loaded Successfully 🚀");

};

// ===============================
// Console Signature
// ===============================

console.log("%cDesigned by Manish Chauhan",
"color:#3b82f6;font-size:18px;font-weight:bold;");