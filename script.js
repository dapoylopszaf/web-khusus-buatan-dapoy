
// ================= ELEMENT =================

const fill = document.getElementById("fill");
const percent = document.getElementById("percent");
const startBtn = document.getElementById("startBtn");

const startStoryBtn = document.getElementById("startStoryBtn");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const btnKenal = document.getElementById("btnKenal");
const btnSuka = document.getElementById("btnSuka");
const btnMoment = document.getElementById("btnMoment");
const btnSong = document.getElementById("btnSong");
const btnLetter = document.getElementById("btnLetter");

const backKenal = document.getElementById("backKenal");
const backSuka = document.getElementById("backSuka");
const backMoment = document.getElementById("backMoment");
const backSong = document.getElementById("backSong");

const finishBtn = document.getElementById("finishBtn");

const bgMusic = document.getElementById("bgMusic");

// ================= PAGE =================

const pages = {

loading:document.getElementById("loadingPage"),

welcome:document.getElementById("welcomePage"),

question:document.getElementById("questionPage"),

menu:document.getElementById("menuPage"),

kenal:document.getElementById("kenalPage"),

suka:document.getElementById("sukaPage"),

moment:document.getElementById("momentPage"),

song:document.getElementById("songPage"),

letter:document.getElementById("letterPage"),

ending:document.getElementById("endingPage")

};

// ================= SHOW PAGE =================

function showPage(page){

Object.values(pages).forEach(p=>{

p.classList.remove("active");

});

page.classList.add("active");

}

// ================= LOADING =================

let progress=0;

const loading=setInterval(()=>{

progress++;

fill.style.width=progress+"%";

percent.innerHTML=progress+"%";

if(progress>=100){

clearInterval(loading);

startBtn.disabled=false;

startBtn.innerHTML="masuk 💗";

}

},20);

// ================= START =================

startBtn.addEventListener("click",()=>{

showPage(pages.welcome);

});

// ================= WELCOME =================

startStoryBtn.addEventListener("click",()=>{

showPage(pages.question);

});

// ================= YES =================

yesBtn.addEventListener("click",()=>{

showPage(pages.menu);

});

// ================= NO =================

let scale=1;

noBtn.addEventListener("click",()=>{

scale+=0.25;

yesBtn.style.transform=`scale(${scale})`;

noBtn.style.position="absolute";

noBtn.style.left=Math.random()*70+"%";

noBtn.style.top=Math.random()*70+"%";

});

// ================= MENU =================

let kenalDone = false;
let sukaDone = false;
let momentDone = false;
let songDone = false;

function checkUnlock() {

    if (kenalDone && sukaDone && momentDone && songDone) {

        btnLetter.disabled = false;
        btnLetter.innerHTML = "💌 buka surat";

    }

}

// ================= AWAL KENAL =================

btnKenal.addEventListener("click", () => {

    kenalDone = true;

    btnKenal.innerHTML = "📖 awal kenal ✅";

    showPage(pages.kenal);

    checkUnlock();

});

// ================= KENAPA SUKA =================

btnSuka.addEventListener("click", () => {

    sukaDone = true;

    btnSuka.innerHTML = "🌷 kenapa bisa suka ✅";

    showPage(pages.suka);

    checkUnlock();

});

// ================= MOMEN =================

btnMoment.addEventListener("click", () => {

    momentDone = true;

    btnMoment.innerHTML = "🕰 momen yang paling diingat ✅";

    showPage(pages.moment);

    checkUnlock();

});

// ================= SONG =================

btnSong.addEventListener("click", () => {

    songDone = true;

    btnSong.innerHTML = "🎵 song that reminds me of you ✅";

    showPage(pages.song);

    checkUnlock();

});

// ================= BACK =================

backKenal.addEventListener("click", () => {

    showPage(pages.menu);

});

backSuka.addEventListener("click", () => {

    showPage(pages.menu);

});

backMoment.addEventListener("click", () => {

    showPage(pages.menu);

});

backSong.addEventListener("click", () => {

    showPage(pages.menu);

});

// ================= BUKA SURAT =================

btnLetter.addEventListener("click", () => {

    showPage(pages.letter);

    bgMusic.volume = 0.4;

    bgMusic.currentTime = 0;

    bgMusic.play().catch(() => {});

    startTyping();

});


// ================= SURAT =================

const letter = `buat kak neiza,

hai kak, dapa sebenernya pengen ngasih surat ini dari lama, tapi baru sekarang dapa berani kasihh ke kakak, mungkin ini jadi satu satunya kesempatan buat jujur sama peerasaan dapa kakk

dapa udah lama suka sama kakak, bagi dapa lamaa bngtt, dan juga dapa cuma bisa ngeliat kakak dari jauh, seneng kalau bisa ngobrol sama kakak(waalaupun bentar WKKWWKWWK), seneng kalau ketemu sama kakak, dan hal hal kecil itu udah cukup bgt untuk bikin hari dapa jadi lebih baikk

dapa sadar kok kakk kalau perasaan itu ga bisa dipaksa, dan juga kita satu organisasi, makanya dapa ga pernah nuntut apa apa dari kakak, dapa cuma nikmatin rasa itu sendiri walaupun dapaa kadang capek karena cuma bisa berharap walau tau ujungnya bakal gimana (ga mungkin bersatu?!?!)

sampai akhirnya dapa tau kalau kakak tau kalo kakak adalah "szaf" disitu dapa sadar kalo dapa harus jaga jarak sama kakak, dan juga dapa dapet informasi dari orang yang nyampaiin ke temen dapa kalo kakak lagi deket sama orang lain.

jujur waktu denger itu rasanya sakit si kak, bukan karena kakak salah atau apa, tapi karena disitu dapa sadar kalau udah waktunya berhenti berharap.

makanya dapa mutusin buat uncrush kakak(walaupunsusah bgt) tapi akan dapa usahain kak, bukan karena rasa sukanya tiba tiba hilang, tapi karena dapa pengen menghargai keputusan kakak dan ga mau jadi orang yang ganggu hubungan atau kebahagiaan kakak.

terima kasih ya kak, tanpa kakak sadari kakak pernah jadi salah satu alasan dapa semangat jalanin hari dapa.

walaupun mungkin buat kakak dapa cuma orang biasa atau hanya adik kelas yang freak mungkin?, tapi buat dapa kakak pernah jadi seseorang yang sangat spesial dan berharga.

semoga hubungan yang lagi kakak jalanin berjalan dengan baik, semoga kakak selalu bahagia, sehat, dan dipertemukan sama orang yang benar benar bisa bikin kakak bahagiaa setiap hari

surat ini ga dibuat buat minta dibales atau berharap kakak berubah pikiran atau mengharapkan balasan, dapa cuma pengen jujur ajaa sama perasaan dapa

terimakasih karena pernah hadir di hidup dapa, walaupun cuma sebagai seseorang yang dikagumi dari jauh.

sekarang waktunya dapa belajar buat berhenti berharap dan ngelanjutin hidup dapa

ihyk kak, u are the person who makes me to be a better person

i love u kak

-dapa (faded letters)`;

const typingText = document.getElementById("typingText");

let typingIndex = 0;

function startTyping() {

    typingText.innerHTML = "";

    finishBtn.style.display = "none";

    typingIndex = 0;

    const card = document.querySelector(".letterCard");

    const timer = setInterval(() => {

        typingText.innerHTML += letter.charAt(typingIndex);

        typingIndex++;

        card.scrollTop = card.scrollHeight;

        if (typingIndex >= letter.length) {

            clearInterval(timer);

            finishBtn.style.display = "inline-block";

        }

    }, 20);

}

// ================= FINISH =================

finishBtn.addEventListener("click", () => {

    showPage(pages.ending);

});

// ================= FADE NAME =================

const fadeName = document.getElementById("fadeName");

if (fadeName) {

    let opacity = 1;

    setInterval(() => {

        opacity -= 0.01;

        if (opacity <= 0) {

            opacity = 1;

        }

        fadeName.style.opacity = opacity;

    }, 50);

}

// ================= HEART EFFECT =================

const heartContainer = document.getElementById("heartContainer");

function createHeart(){

    if(!heartContainer) return;

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "💗";

    heart.style.left = Math.random()*100 + "%";

    heart.style.fontSize = (18 + Math.random()*20) + "px";

    heartContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },6000);

}

// ================= ENDING EFFECT =================

finishBtn.addEventListener("click",()=>{

    showPage(pages.ending);

    setInterval(createHeart,500);

});

// ================= HOVER MENU =================

[
btnKenal,
btnSuka,
btnMoment,
btnSong,
btnLetter
].forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="scale(1.03)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="scale(1)";

    });

});

// ================= PESAN CONSOLE =================

console.log("untuk kak neiza 🌸");
console.log("semoga hari kakak selalu bahagia.");
console.log("- dapa -");

