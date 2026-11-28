const languageBtn = document.getElementById("languageBtn");
const musicBtn = document.getElementById("musicBtn");
const typedMessage = document.getElementById("typedMessage");
const music = document.getElementById("backgroundMusic");

let currentLanguage = "ar";
let musicPlaying = false;
let typingTimer;

const messages = {
    ar: "في يوم ميلادكِ، أتمنى أن تتوقف عقارب الحزن قليلاً، وأن تمنحكِ الحياة استراحة من كل ما أثقل قلبكِ يوماً. أتمنى أن تبتسم لكِ الأيام كما تبتسم النجوم للسماء، وأن تجد روحكِ في هذا العالم متسعاً من الطمأنينة، بعيداً عن ضجيج الحياة وتقلباتها.\n\nيا هبوب، لا أعلم كيف يمكن للكلمات أن تصف أمنياتي لكِ، ولا كيف يمكن لحروفٍ بسيطة أن تحمل كل هذا القدر من التمنيات الجميلة، لكنني سأحاول أن أترك لكِ بين سطورها شيئاً من الودّ الذي لا تستطيع المسافات أن تعبّر عنه.\n\nأتمنى أن تكون أيامكِ القادمة شبيهة بحدائق الورد، لا تذبل فيها أحلامكِ، وأن تكون سماؤكِ مليئة بالنجوم، حتى في أكثر لياليكِ عتمة. أتمنى أن تجدي في كل صباح سبباً صغيراً يدفعكِ للابتسام، وأن تعثري بين تفاصيل الحياة على أشياء تستحق الفرح، ولو كانت بسيطة وعابرة.\n\nأتمنى ألا تضطري إلى إخفاء حزنكِ خلف ابتسامة، وألا تجدي نفسكِ مضطرة إلى التظاهر بالقوة حين تحتاجين إلى بعض الراحة. أتمنى أن تكون الحياة أكثر لطفاً معكِ، وأن تعوّضكِ عن كل لحظةٍ لم تكن كما تمنيتِ، وعن كل أمنية احتفظتِ بها في قلبكِ ولم تجد طريقها إلى الواقع بعد.\n\nليتني أستطيع أن أهديكِ شيئاً يليق بجمال هذا اليوم، شيئاً لا ينتهي بانقضاء الساعات، ولا تبهت قيمته مع مرور الزمن؛ لكنني لا أملك سوى هذه الكلمات، وبعض الأمنيات الصادقة التي أتمنى أن تجد طريقها إليكِ.\n\nوفي عامكِ الجديد، أتمنى أن تقتربي أكثر من أحلامكِ، وأن تكتشفي في نفسكِ أشياء جميلة لم تنتبهي إليها من قبل، وأن تظل روحكِ محتفظة بذلك النور الذي يجعلها مختلفة، مهما تبدّلت الفصول وتغيّرت الأيام.\n\nكل عام وأنتِ بخير يا هبوب، وكل عام وأنتِ أقرب إلى السعادة، وأبعد عن الحزن، وأكثر اطمئناناً إلى نفسكِ وإلى الحياة.\n\nعيد ميلاد سعيد، ولعلّ هذا العام يحمل إليكِ من الجمال ما يفوق أمنياتكِ، ومن الفرح ما يجعلكِ تنظرين إلى الأيام الماضية وتبتسمين، لأن القادم كان يستحق الانتظار. 🌹",
    en: "On your birthday, I hope sadness takes a little break, and life smiles at you like the stars smile at the sky. May your days be like roses, your skies always filled with stars, and your heart always at peace. I don't know if words are enough to express my wishes for you, but I hope this new year of your life is more beautiful than all the ones before. Happy Birthday, Hبوب. 🌹"
};

languageBtn?.addEventListener("click", () => {
    currentLanguage = currentLanguage === "ar" ? "en" : "ar";
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-ar]").forEach(element => {
        element.textContent = element.getAttribute("data-" + currentLanguage);
    });

    languageBtn.textContent = currentLanguage === "ar" ? "English" : "العربية";
    updateMusicButton();

    if (typedMessage) startTyping();
});

function updateMusicButton() {
    musicBtn.textContent = currentLanguage === "ar"
        ? (musicPlaying ? "♫ إيقاف الموسيقى" : "♫ تشغيل الموسيقى")
        : (musicPlaying ? "♫ Stop music" : "♫ Play music");
}

musicBtn?.addEventListener("click", async () => {
    if (!musicPlaying) {
        try {
            await music.play();
            musicPlaying = true;
        } catch (error) {
            alert("تعذر تشغيل الموسيقى. تأكد من وجود ملف music.mp3 داخل مجلد المشروع.");
        }
    } else {
        music.pause();
        musicPlaying = false;
    }
    updateMusicButton();
});

function startTyping() {
    clearInterval(typingTimer);
    typedMessage.textContent = "";
    const message = messages[currentLanguage];
    let index = 0;

    typingTimer = setInterval(() => {
        typedMessage.textContent += message[index];
        index++;
        if (index >= message.length) clearInterval(typingTimer);
    }, 45);
}

function createPetal() {
    const petal = document.createElement("div");
    petal.className = "petal";
    const flowers = ["🌸", "🌹", "🌷"];
    petal.textContent = flowers[Math.floor(Math.random() * flowers.length)];
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = (15 + Math.random() * 15) + "px";

    const duration = 5 + Math.random() * 6;
    petal.style.animationDuration = duration + "s";
    document.getElementById("petals").appendChild(petal);
    setTimeout(() => petal.remove(), duration * 1000);
}

setInterval(createPetal, 800);

if (typedMessage) startTyping();
