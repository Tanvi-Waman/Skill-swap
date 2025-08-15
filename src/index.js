gsap.from("ul .gnav",{
    color:"red",
    opacity:0,
    duration:1,
    delay:0.5,
    y:30,
    stagger:0.5
})
gsap.from(".btn_need",{
    color:"red",
    opacity:0,
    duration:1,
    delay:0.5,
    y:30,
    stagger:0.5
})
gsap.from(".btn_have",{
    color:"red",
    opacity:0,
    duration:1,
    delay:0.5,
    y:30,
    stagger:0.5
})

gsap.from(".grightskill",{
    color:"red",
    opacity:0,
    duration:1,
    delay:0.5,
    x:300,
    stagger:1
})

gsap.from(".gtext-skill",{
    color:"red",
    opacity:0,
    duration:1,
    delay:0.5,
    x:-300,
    stagger:1
})


gsap.from(".gsaksham",{
    opacity:0,
    duration:1,
    delay:0.5,
    scale:0
})
gsap.from(".gneedscroll , .gskillscroll",{
    opacity:0,
    duration:1,
    delay:0.5,
    scale:0
})



gsap.from(".fea" , {
    opacity: 0,
    duration: 1,
    delay: 0.5,
    y: -300,
    stagger: 0.5,
    scrollTrigger: {
        trigger: ".fea",
        start: "top 50%",
        end: "bottom 20%",
        scrub: 1,
        
    }
});
gsap.from(".fea-card1" , {
    opacity: 0,
    duration: 1,
    delay: 0.5,
    x: 400,
    stagger: 0.5,
    scrollTrigger: {
        trigger: ".fea",
        start: "top 50%",
        end: "bottom 20%",
        scrub: 1,
        
    }
});
gsap.from(".fea-card2" , {
    opacity: 0,
    duration: 1,
    delay: 0.5,
    y: -300,
    stagger: 0.5,
    scrollTrigger: {
        trigger: ".fea",
        start: "top 50%",
        end: "bottom 20%",
        scrub: 1,
        
    }
});
gsap.from(".fea-card3" , {
    opacity: 0,
    duration: 1,
    delay: 0.5,
    x: -400,
    stagger: 0.5,
    scrollTrigger: {
        trigger: ".fea",
        start: "top 50%",
        end: "bottom 20%",
        scrub: 1,
        
    }
});
gsap.from(".gscroll-mission, .gscroll-missioninfo" , {
    opacity: 0,
    duration: 1,
    delay: 0.5,
    y: -30,
    stagger: 0.5,
    scrollTrigger: {
        trigger: ".gscroll-mission",
        trigger: ".gscroll-mission",
        start: "top 50%",
        end: "bottom 20%",
        scrub: 1,
        
    }
});

gsap.from(".first-imgscroll", {
    opacity: 0,
    duration: 1.2, // Slightly increased duration for smoother animation
    delay: 0.3, // Reduced delay for better sync
    y: -30,
    stagger: 0.4, // Adjusted stagger for better timing
    scrollTrigger: {
        trigger: ".first-imgscroll",
        start: "top 60%", // Adjusted start position for better sync
        end: "bottom 30%", // Adjusted end position for smoother transition
        scrub: 1,
        
    }
});
gsap.from(".second-imgscroll", {
    opacity: 0,
    duration: 1.2, // Slightly increased duration for smoother animation
    delay: 0.5, // Adjusted delay for better sync with the first image
    y: -30,
    stagger: 0.4, // Adjusted stagger for better timing
    scrollTrigger: {
        trigger: ".second-imgscroll",
        start: "top 60%", // Adjusted start position for better sync
        end: "bottom 30%", // Adjusted end position for smoother transition
        scrub: 1,
        
    }
});
gsap.from(".third-imgscroll", {
    opacity: 0,
    duration: 1.2, // Slightly increased duration for smoother animation
    delay: 0.7, // Adjusted delay for better sync with the second image
    y: -30,
    stagger: 0.4, // Adjusted stagger for better timing
    scrollTrigger: {
        trigger: ".third-imgscroll",
        start: "top 60%", // Adjusted start position for better sync
        end: "bottom 30%", // Adjusted end position for smoother transition
        scrub: 1,
        
    }
});

document.addEventListener("DOMContentLoaded", function () {
    let index = 0;
    const slides = document.querySelectorAll(".slide");

    function showSlides() {
        gsap.to(slides, { opacity: 0, duration: 1 });
        gsap.to(slides[index], { opacity: 1, duration: 1 });
        index = (index + 1) % slides.length;
        setTimeout(showSlides, 3000); // Change slide every 3 seconds
    }

    showSlides();
});

document.querySelector(".btn_need").addEventListener("click", () => {
    window.location.href = './freelancer.html';
});
document.querySelector(".btn_have").addEventListener("click", () => {
    window.location.href = './discover.html';
});
document.addEventListener("DOMContentLoaded", function () {
    const signInBtn = document.getElementById("signInBtn");

    if (signInBtn) {
        signInBtn.addEventListener("click", function () {
            window.location.href = './Login.html'; // Update with the correct login page
        });
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const viewAllBtn = document.getElementById("viewAllBtn");

    if (viewAllBtn) {
        viewAllBtn.addEventListener("click", function () {
            window.location.href = './discover.html'; // Update with the correct page
        });
    }
});