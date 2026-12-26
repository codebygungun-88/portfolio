// Hamburger Menu
let menuBtn = document.querySelector(".menuBtn");
let menuContainer = document.querySelector(".dropdown");
let closeBtn = document.querySelector(".closebtn");

menuBtn.addEventListener("click", () => {
  dropdown.style.display = "block";
});

closeBtn.addEventListener("click", () => {
  dropdown.style.display = "none";
});

menuContainer.addEventListener("click", (e) => {
  if (e.target === menuContainer) {
    dropdown.style.display = "none";
  }
});

// Animated Counters
let counters = document.querySelectorAll(".counter");

counters.forEach((counter) => {

    let target = Number(counter.dataset.target);
    let count = 0;

    let interval = setInterval(() => {
        count++;
        counter.innerText = count + "+";

        if (count >= target) {
            clearInterval(interval);
        }
    }, 100);

});

// FAQ Toggle
let questions = document.querySelectorAll(".question");

questions.forEach((question) => {
    question.addEventListener("click", () => {

        let card = question.parentElement;
        let isOpen = card.classList.contains("active");

        document.querySelectorAll(".faq-card").forEach((item) => {
            item.classList.remove("active");
        });

        if (!isOpen) {
            card.classList.add("active");
        }
    });
});
// Form Validation

let form = document.querySelector("#contactForm");
let name = document.querySelector("#name");
let email = document.querySelector("#email");
let message = document.querySelector("#message");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    document.querySelector("#nameError").innerText = "";
    document.querySelector("#emailError").innerText = "";
    document.querySelector("#messageError").innerText = "";
    document.querySelector("#successMessage").innerText = "";

    if (name.value === "") {
        document.querySelector("#nameError").innerText = "Please Enter your name!";
    }

    else if (email.value === "") {
        document.querySelector("#emailError").innerText = "Please Enter your email";
    }


    else if (message.value === "") {
        document.querySelector("#messageError").innerText = "Please write something!";
    }

    else {
        document.querySelector("#successMessage").innerText =
            "Your message submitted successfully!";

        form.reset();
    }

});

// Popup Modal
let popup = document.querySelector(".popup");
let imgBtn = document.querySelector(".img-intro");
let popupclose = document.querySelector(".popup-close");

imgBtn.addEventListener("click" , () =>{
    popup.classList.toggle("done")
})

popupclose.addEventListener("click", () =>{
   popup.classList.remove("done")
})
// Date & Time

function showDateTime(){
    let now = new Date();

    document.querySelector("#dateTime").innerHTML=
    now.toLocaleDateString()+
    "<br>" + now.toLocaleTimeString();
}
showDateTime();
setInterval(showDateTime, 1000);

// Slider

let track = document.querySelector("#sliderTrack");
let cards = document.querySelectorAll(".project-card");

let nextBtn = document.querySelector("#nextBtn");
let prevBtn = document.querySelector("#prevBtn");

let index = 0;

function updateSlider() {
    track.style.transform = `translateX(-${index * 100}%)`;
}

nextBtn.addEventListener("click", () => {
    if (index < cards.length - 1) {
        index++;
    } else {
        index = 0;
    }

    updateSlider();
});

prevBtn.addEventListener("click", () => {
    if (index > 0) {
        index--;
    } else {
        index = cards.length - 1;
    }

    updateSlider();
});