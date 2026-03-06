// PROJECT IMAGE DATA
const projectData = {
    artapp: ["Art-App.png"],
    robot: ["robot.1.jpg","robot.2.jpg","robot.3.jpg"],
    studform: ["StudForm.java.png", "StudForm1.java.png"]
};

// SELECT ELEMENTS
const cards = document.querySelectorAll(".card");
const modal = document.getElementById("projectModal");
const closeModal = document.getElementById("closeModal");
const modalImages = document.getElementById("modalImages");
const profile = document.querySelector('.profile-img'); 

// MODAL FUNCTIONALITY
cards.forEach(card => {
    card.addEventListener("click", () => {
        const projectKey = card.getAttribute("data-project");
        const images = projectData[projectKey];

        modalImages.innerHTML = "";

        images.forEach(src => {
            const img = document.createElement("img");
            img.src = src;
            img.alt = projectKey;
            modalImages.appendChild(img);
        });

        modal.classList.add("show");
    });
});

closeModal.addEventListener("click", () => {
    modal.classList.remove("show");
});

modal.addEventListener("click", e => {
    if (e.target === modal) {
        modal.classList.remove("show");
    }
});

// PROFILE IMAGE 3D EFFECT
profile.addEventListener('mousemove', (e) => {
    const rect = profile.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const deltaX = (x - centerX) / centerX; 
    const deltaY = (y - centerY) / centerY; 

    const rotateX = deltaY * 10; 
    const rotateY = deltaX * 10; 
    profile.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;

    const shadowX = deltaX * 30;
    const shadowY = deltaY * 30;
    profile.style.boxShadow = `${-shadowX}px ${-shadowY}px 60px rgba(14,118,214,0.9)`;
});

profile.addEventListener('mouseleave', () => {
    profile.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    profile.style.boxShadow = '0 0 50px rgba(14,118,214,0.8)'; 
});

// STAR CANVAS
const canvas = document.getElementById('starBg');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

const stars = [];
const numStars = 200;

for (let i = 0; i < numStars; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2,
        speed: Math.random() * 0.5 + 0.2,
        opacity: Math.random()
    });
}

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI*2);
        ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;
        ctx.fill();

        star.y += star.speed;
        if(star.y > canvas.height) {
            star.y = 0;
            star.x = Math.random()*canvas.width;
        }

        star.opacity += (Math.random()-0.5)*0.05;
        if(star.opacity<0) star.opacity=0;
        if(star.opacity>1) star.opacity=1;
    });
    requestAnimationFrame(animateStars);
}

animateStars();

// HERO ANIMATION
window.addEventListener("load", function () {
    const left = document.querySelector(".hero-left");
    const right = document.querySelector(".hero-right");
    const image = document.querySelector(".profile-img");

    setTimeout(()=>{left.classList.add("show");},200);
    setTimeout(()=>{right.classList.add("show"); image.classList.add("show");},600);
});

// SCROLL REVEAL
function revealOnScroll(){
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach(el=>{
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const revealPoint = 100;
        if(elementTop < windowHeight - revealPoint){
            el.classList.add("active");
        }
    });

    cards.forEach((card,index)=>{
        setTimeout(()=>{card.classList.add("active");},index*200);
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);