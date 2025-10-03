const quizData = [
    {
        question: "Ką daryti, jei pastebi, kad tavo socialinio tinklo profilyje kažkas dalinasi įžeidžiančiu turiniu apie tave?",
        options: [
            "Nesijaudinti ir ignoruoti, tai tik internetas.",
            "Atsakyti tuo pačiu – \"atsiliepti\" dar aštriau.",
            "Užblokuoti vartotoją ir pranešti (angl. report) apie įžeidžiantį turinį platformos administracijai.",
            "Ištrinti savo profilį, kad išvengtum problemos."
        ],
        correct: 2,
        explanation: "Nereikėtų ignoruoti patyčių ar atsilyginti tuo pačiu. Geriausias ir efektyviausias būdas – pranešti apie tai platformos administracijai. Tai padeda ne tik tau, bet ir prisideda prie saugesnės internetinės erdvės kūrimo."
    },
    {
        question: "Koks yra pagrindinis skirtumas tarp stipraus ir silpno slaptažodžio?",
        options: [
            "Stiprus slaptažodis yra trumpesnis, kad būtų lengviau įsiminti.",
            "Stiprus slaptažodis naudoja tik raides.",
            "Stiprus slaptažodis yra ilgas ir jame derinami skirtingi simboliai: didžiosios ir mažosios raidės, skaičiai bei specialūs simboliai (pvz., !, ?, #).",
            "Silpnas slaptažodis yra tas, kurį nustatė pats kompiuteris."
        ],
        correct: 2,
        explanation: "Kuo ilgesnis ir sudėtingesnis slaptažodis, tuo sunkiau jį atspėti. Vengti reikėtų lengvai nuspėjamų slaptažodžių, tokių kaip gimimo datos ar vardai."
    },
    {
        question: "Gavai žinutę, kurioje tavęs prašo skubiai paspausti nuorodą ir atnaujinti banko paskyros duomenis. Ką daryti?",
        options: [
            "Spustelėti nuorodą ir suvesti duomenis, kad tavo sąskaita nebūtų užblokuota.",
            "Iškart persiųsti žinutę draugams.",
            "Ignoruoti žinutę, nes tai greičiausiai yra sukčiavimas (angl. phishing).",
            "Susisiekti su banku ir pasiteirauti, ar tai tikra žinutė."
        ],
        correct: 3,
        explanation: "Tai klasikinė phishing ataka. Bankai niekada neprašys atnaujinti duomenų per nuorodas el. paštu ar žinutėmis. Visada geriausia patikrinti informaciją oficialiais kanalais, susisiekus su įmone."
    },
    {
        question: "Kokios tavo nuotraukos, tikrai nerekomenduojamos talpinti internete?",
        options: [
            "selfie nuotraukos su draugais.",
            "Nuotraukos, atskleidžiančios jautrius asmeninius duomenis, pvz., asmens tapatybės kortelę, kreditinę kortelę ar namų adresą.",
            "Nuotraukos iš atostogų su šeima.",
            "Nuotraukos iš mokyklos renginio."
        ],
        correct: 1,
        explanation: "Visada apgalvok, kokia informacija daliniesi. Phishing sukčiai gali panaudoti tavo asmeninius duomenis tapatybės vagystei."
    },
    {
        question: "Kas yra skaitmeninė pėdsakai (angl. digital footprints)?",
        options: [
            "Žinutės, kurias tu siunti draugams privačiai.",
            "Visi duomenys, kuriuos palieki internete, įskaitant naršymo istoriją, komentarų istoriją ir \"patiktukus\" (likes).",
            "Specialus kodas, reikalingas prisijungti prie svetainių.",
            "Tavo follower skaičius socialiniuose tinkluose."
        ],
        correct: 1,
        explanation: "Viskas, ką darai internete – nuo paieškų iki \"patiktukų\" – palieka pėdsakus, kurie gali būti atsekami ir saugomi ilgą laiką. Todėl svarbu atsakingai elgtis internete."
    }
];

// Pradinės reikšmės
let currentQuestion = 0;
let score = 0;
let quizStarted = false;

const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedbackContainer = document.getElementById('feedback-container');
const feedbackText = document.getElementById('feedback-text');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const finalScore = document.getElementById('final-score');
const scoreMessage = document.getElementById('score-message');

function initQuiz() {
    totalQuestionsSpan.textContent = quizData.length;
    showScreen('welcome');
}

// Papildoma funkcija roodyt reikiamą konteinerį pagal paduotą parametrą
function showScreen(screenName) {

    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    

    if (screenName === 'welcome') {
        welcomeScreen.classList.add('active');
    } else if (screenName === 'quiz') {
        quizScreen.classList.add('active');
    } else if (screenName === 'results') {
        resultsScreen.classList.add('active');
    }
}

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    quizStarted = true;
    showScreen('quiz');
    loadQuestion();
}


function loadQuestion() {
    const question = quizData[currentQuestion];
    
    // Atnaujina klausimų skaičių
    currentQuestionSpan.textContent = currentQuestion + 1;
    
    // Setina klausimo tekstą
    questionText.textContent = question.question;
    
    // Show options container
    optionsContainer.style.display = 'block';
    
    // Dinamiškai sukuria klausimo atsakymus
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = option;
        optionElement.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionElement);
    });
    
    feedbackContainer.style.display = 'none';
}


function selectOption(selectedIndex) {
    if (feedbackContainer.style.display === 'block') return; // Kad negalėtų atra kartą pasirinkti atsakymą
    
    const question = quizData[currentQuestion];
    
    // Atvaizduoja atsakymo tekstą ir paaiškinimą
    showFeedback(selectedIndex === question.correct, question.explanation, selectedIndex);
}


function showFeedback(isCorrect, explanation, selectedIndex) {
    const question = quizData[currentQuestion];
    
    // Hide all options
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.style.display = 'none';
    
    // Update score
    if (isCorrect) {
        score++;
    }
    

    const correctAnswer = question.options[question.correct];
    feedbackText.innerHTML = `
        <div style="color: ${isCorrect ? '#4caf50' : '#f44336'}; font-weight: 600; margin-bottom: 15px; font-size: 1.2rem;">
            ${isCorrect ? '✅ Teisingai!' : '❌ Neteisingai!'}
        </div>
        <div style="color: #333; font-weight: 600; margin-bottom: 10px;">
            Teisingas atsakymas: ${correctAnswer}
        </div>
        <div style="color: #666;">
            ${explanation}
        </div>
    `;
    
    feedbackContainer.style.display = 'block';
    
    // Mygtuko tekstas
    if (currentQuestion === quizData.length - 1) {
        nextBtn.textContent = 'Žiūrėti rezultatus';
    } else {
        nextBtn.textContent = 'Kitas klausimas';
    }
}


function nextQuestion() {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResults();
    }
}


function showResults() {
    showScreen('results');
    

    finalScore.textContent = score;
    

    const percentage = Math.round((score / quizData.length) * 100);
    let message = '';
    if (percentage >= 90) {
        message = 'Šaunuolis! Tavo skaitmeninės higienos įgūdžiai yra puikūs. Tu esi geras pavyzdys, kaip saugiai ir atsakingai elgtis internete.';
    } else if (percentage >= 70) {
        message = 'Geras rezultatas! Tu puikiai išmanai skaitmeninį saugumą, tačiau dar yra kur pasitempti. Atkreipk dėmesį į klausimus, kuriuose suklydai, kad ateityje būtum dar labiau saugesnis.';
    } else {
        message = 'Šis testas parodė, kad skaitmeninė higiena tau dar naujiena. Internete yra daug rizikų, todėl dabar puikus metas pasidomėti, kaip apsaugoti savo asmeninius duomenis ir išvengti nemalonių situacijų.';
    }
    scoreMessage.textContent = message;
    
}


function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    quizStarted = false;
    showScreen('welcome');
}


startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);


document.addEventListener('DOMContentLoaded', initQuiz);
