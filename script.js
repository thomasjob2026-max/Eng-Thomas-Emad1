
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const questionScreen = document.getElementById("question-screen");

// حركة هروب زرار No
noBtn.addEventListener("mouseover", function() {
    const maxWidth = window.innerWidth - noBtn.offsetWidth;
    const maxHeight = window.innerHeight - noBtn.offsetHeight;

    const randomX = Math.floor(Math.random() * maxWidth);
    const randomY = Math.floor(Math.random() * maxHeight);

    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
});

// الأكشن عند الضغط على Yes
yesBtn.addEventListener("click", function() {
    // تشغيل الأغنية
    const audio = new Audio("music.mp3");
    audio.play().catch(function(error) {
        console.log("Autoplay blocked:", error);
    });

    // تغيير الشاشة وعرض الصور
    questionScreen.innerHTML = `
        <h2 style="color: #ff4d6d; margin-bottom: 20px;">❤️</h2>
        <div style="width: 300px; height: 300px; margin: 0 auto; border-radius: 15px; overflow: hidden; box-shadow: 0 8px 25px rgba(0,0,0,0.15);">
            <img id="slideshow" src="images/1.jpeg" style="width: 100%; height: 100%; object-fit: cover; transition: all 0.5s ease;">
        </div>
    `;

    // تبديل الـ 8 صور كل ثانيتين ونص
    let currentImageNumber = 1;
    const totalImages = 9;
    const imgElement = document.getElementById("slideshow");

    setInterval(function() {
        currentImageNumber++;
        if (currentImageNumber > totalImages) {
            currentImageNumber = 1;
        }
        imgElement.src = `images/${currentImageNumber}.jpeg`;
    }, 2500);
});