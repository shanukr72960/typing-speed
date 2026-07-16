
const textRepository = {
    english: {
        easy: ["The environment means everything that is around us, including plants, animals, air, water, and soil." ,"All these things are very important for our lives. Just like we need clean air to breathe and clean water to drink, the environment provides us with all of these. Today, because of pollution, our environment is getting dirty. To save it, we should plant more trees and stop using plastic. If we keep our environment clean, we will all stay healthy and happy."],
        medium: ["Today, the biggest challenges facing the environment are deforestation and rising pollution. As cities grow, smoke from factories and vehicles is making the air toxic. This is causing global warming, which is changing weather patterns across the world—leading to extreme heat waves in some places and unpredictable floods in others. To protect the environment, we need to take real action instead of just talking." ,"We must adopt the formula of Reduce, Reuse, and Recycle and shift toward renewable energy like solar power to maintain Earth's natural balance.."],
        hard: ["The environment is not an isolated concept; rather, it is a complex ecosystem where every living and non-living component is interdependent.", "When we clear forests or pollute rivers, we disrupt the delicate ecological balance, leading to a severe loss of biodiversity and the extinction of various species. In the modern era, there is an urgent need for Sustainable Development—progress that meets the needs of the present without compromising the ability of future generations to meet their own needs." ,"Minimizing our carbon footprint and enforcing eco-friendly policies is no longer an option, but a mandatory requirement for human survival."]
    },
    hindi: {
        easy: ["पर्यावरण का अर्थ है वह सब कुछ जो हमारे आस-पास है, जिसमें पेड़-पौधे, जानवर, हवा, पानी और मिट्टी शामिल हैं।", "ये सभी चीजें हमारे जीवन के लिए बहुत महत्वपूर्ण हैं। जैसे हमें सांस लेने के लिए साफ हवा और पीने के लिए साफ पानी की आवश्यकता होती है, पर्यावरण हमें यह सब प्रदान करता है। आज, प्रदूषण के कारण हमारा पर्यावरण गंदा हो रहा है। इसे बचाने के लिए हमें अधिक से अधिक पेड़ लगाने चाहिए और प्लास्टिक का उपयोग बंद करना चाहिए। यदि हम अपने पर्यावरण को साफ रखेंगे, तो हम सभी स्वस्थ और खुश रहेंगे।."],
        medium: ["आज पर्यावरण के सामने सबसे बड़ी चुनौतियाँ वनों की अंधाधुंध कटाई और बढ़ता प्रदूषण हैं। जैसे-जैसे शहरों का विकास हो रहा है, कारखानों और वाहनों से निकलने वाला धुआं हवा को जहरीला बना रहा है। " ,"यह ग्लोबल वार्मिंग (वैश्विक ताप) का कारण बन रहा है, जिससे पूरी दुनिया में मौसम का चक्र बदल रहा है—कहीं अत्यधिक गर्मी पड़ रही है तो कहीं अचानक भीषण बाढ़ आ रही है। पर्यावरण की रक्षा के लिए हमें केवल बातें करने के बजाय वास्तविक कदम उठाने होंगे। हमें कम उपयोग, पुनः उपयोग और पुनर्चक्रण के सिद्धांत को अपनाना होगा और पृथ्वी के प्राकृतिक संतुलन को बनाए रखने के लिए सौर ऊर्जा जैसे नवीकरणीय ऊर्जा स्रोतों की ओर बढ़ना होगा।."],
        hard: ["पर्यावरण कोई अलग-थलग अवधारणा नहीं है; बल्कि, यह एक जटिल पारिस्थितिकी तंत्र (Ecosystem) है जहाँ हर सजीव और निर्जीव घटक एक-दूसरे पर निर्भर है।" ,"जब हम जंगलों को साफ करते हैं या नदियों को प्रदूषित करते हैं, तो हम नाजुक पारिस्थितिक संतुलन को बिगाड़ देते हैं, जिससे जैव विविधता को भारी नुकसान होता है और कई प्रजातियां हमेशा के लिए विलुप्त हो जाती हैं। " ,"आधुनिक युग में, सतत विकास (Sustainable Development) की सख्त आवश्यकता है—ऐसा विकास जो आने वाली पीढ़ियों की आवश्यकताओं से समझौता किए बिना वर्तमान की जरूरतों को पूरा करे। अपने कार्बन फुटप्रिंट को कम करना और पर्यावरण-अनुकूल नीतियों को लागू करना अब केवल एक विकल्प नहीं, बल्कि मानव अस्तित्व को बचाए रखने के लिए एक अनिवार्य आवश्यकता बन चुका है।."]
    }
};


let environment = { serverUrl: "", username: "", language: "english", mode: "medium" };
let chronoTimer = 120;
let timeRemaining = chronoTimer;
let masterInterval = null;
let typingActive = false;
let criticalErrors = 0;
let characterStrikes = 0;


let historicalDataLedger = [];


const views = {
    reg: document.getElementById("screen-reg"),
    arena: document.getElementById("screen-arena"),
    cert: document.getElementById("screen-cert"),
    ledger: document.getElementById("screen-ledger")
};


const registrationForm = document.getElementById("registration-form");
const paragraphBox = document.getElementById("paragraph");
const inputField = document.getElementById("input");
const timeDisplay = document.getElementById("time");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const bestDisplay = document.getElementById("best");
const userDisplay = document.getElementById("user-display");
const restartBtn = document.getElementById("restart");
const themeToggle = document.getElementById("theme-toggle");
const dbToast = document.getElementById("db-toast");

const downloadPdfBtn = document.getElementById("download-pdf-btn");
const goToLedgerBtn = document.getElementById("go-to-ledger-btn");
const goToLedgerFromReg = document.getElementById("go-to-ledger-from-reg");
const ledgerBackBtn = document.getElementById("ledger-back-btn");
const purgeLedgerBtn = document.getElementById("purge-ledger-btn");
const ledgerDataRows = document.getElementById("ledger-data-rows");


function showToast(message) {
    dbToast.innerHTML = message;
    dbToast.classList.add("visible");
    setTimeout(() => {
        dbToast.classList.remove("visible");
    }, 3000);
}

themeToggle.addEventListener("click", () => {
    const activeTheme = document.documentElement.getAttribute("data-theme");
    const targetTheme = activeTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", targetTheme);
    themeToggle.querySelector("i").className = targetTheme === "dark" ? "fa-solid fa-moon" : "fa-solid fa-sun";
});


function navigateToScreen(targetScreenId) {
    Object.keys(views).forEach(key => {
        if (views[key].id === targetScreenId) {
            views[key].classList.add("active");
        } else {
            views[key].classList.remove("active");
        }
    });
}

document.querySelectorAll(".back-btn-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
        clearInterval(masterInterval);
        typingActive = false;
        inputField.value = "";
        inputField.disabled = true;
        navigateToScreen(btn.getAttribute("data-target"));
    });
});


registrationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    environment.serverUrl = document.getElementById("reg-server").value;
    environment.username = document.getElementById("reg-name").value.trim();
    environment.language = document.getElementById("reg-lang").value;
    environment.mode = document.getElementById("reg-mode").value;

    localStorage.setItem("sk_active_user_env", JSON.stringify(environment));
    
    commitUserToLedgerStorage(environment);
    navigateToScreen("screen-arena");
    bootTypingTest();
});

function resolveBestScoreKey() {
    const userClean = environment.username.replace(/\s+/g, "_").toLowerCase();
    return `sk_record_${userClean}_${environment.language}_${environment.mode}`;
}


function bootTypingTest() {
    clearInterval(masterInterval);
    timeRemaining = chronoTimer;
    typingActive = false;
    criticalErrors = 0;
    characterStrikes = 0;

    userDisplay.innerText = `${environment.username} 🌐 [${environment.mode.toUpperCase()}]`;
    timeDisplay.innerText = timeRemaining;
    wpmDisplay.innerText = 0;
    accuracyDisplay.innerText = 100;

    const savedRecord = localStorage.getItem(resolveBestScoreKey()) || 0;
    bestDisplay.innerText = savedRecord;

    const sentencePool = textRepository[environment.language][environment.mode];
    const targetString = sentencePool[Math.floor(Math.random() * sentencePool.length)];

    paragraphBox.innerHTML = "";
    const fragment = document.createDocumentFragment();
    targetString.split("").forEach((char, index) => {
        const token = document.createElement("span");
        token.textContent = char;
        if (index === 0) token.classList.add("active");
        fragment.appendChild(token);
    });
    paragraphBox.appendChild(fragment);

    inputField.value = "";
    inputField.disabled = false;
    setTimeout(() => inputField.focus(), 450);
}

inputField.addEventListener("input", () => {
    const activeSpans = paragraphBox.querySelectorAll("span");
    const rawInput = inputField.value;
    const streamChars = rawInput.split("");

    if (!typingActive && streamChars.length > 0) {
        typingActive = true;
        beginCountdown();
    }

    criticalErrors = 0;
    characterStrikes = streamChars.length;

    activeSpans.forEach((span, index) => {
        const keyedChar = streamChars[index];
        if (keyedChar == null) {
            span.className = "";
            if (index === streamChars.length) span.classList.add("active");
        } else if (keyedChar === span.textContent) {
            span.className = "correct";
        } else {
            span.className = "incorrect";
            criticalErrors++;
        }
    });

    let computedAccuracy = 100;
    if (characterStrikes > 0) {
        computedAccuracy = Math.round(((characterStrikes - criticalErrors) / characterStrikes) * 100);
    }
    accuracyDisplay.innerText = Math.max(0, computedAccuracy);

    let elapsedTime = chronoTimer - timeRemaining;
    if (elapsedTime > 0) {
        let calculations = Math.round((((characterStrikes - criticalErrors) / 5) / elapsedTime) * 60);
        wpmDisplay.innerText = Math.max(0, calculations);
    }

    if (characterStrikes === activeSpans.length) {
        terminateEvaluation();
    }
});

function beginCountdown() {
    masterInterval = setInterval(() => {
        if (timeRemaining > 0) {
            timeRemaining--;
            timeDisplay.innerText = timeRemaining;

            let elapsedTime = chronoTimer - timeRemaining;
            let currentVelocity = Math.round((((characterStrikes - criticalErrors) / 5) / elapsedTime) * 60);
            wpmDisplay.innerText = Math.max(0, currentVelocity);
        } else {
            terminateEvaluation();
        }
    }, 1000);
}


function terminateEvaluation() {
    clearInterval(masterInterval);
    inputField.disabled = true;

    const netWPM = parseInt(wpmDisplay.innerText);
    const accuracy = parseInt(accuracyDisplay.innerText);

    const recordKey = resolveBestScoreKey();
    const storedBest = parseInt(localStorage.getItem(recordKey)) || 0;
    if (netWPM > storedBest) {
        localStorage.setItem(recordKey, netWPM);
    }

    updateHistoricalLedgerEntry(environment.username, netWPM, accuracy);

   
    document.getElementById("cert-candidate-name").innerText = environment.username;
    document.getElementById("cert-server").innerText = environment.serverUrl;
    document.getElementById("cert-lang").innerText = environment.language.toUpperCase();
    document.getElementById("cert-mode").innerText = environment.mode.toUpperCase();
    document.getElementById("cert-wpm").innerText = `${netWPM} WPM`;
    document.getElementById("cert-accuracy").innerText = `${accuracy}%`;
    document.getElementById("cert-errors").innerText = `${criticalErrors} Chars`;
    document.getElementById("cert-date").innerText = new Date().toISOString().split('T')[0];

    showToast("🏁 Session Complete. Certificate Node generated.");
    setTimeout(() => navigateToScreen("screen-cert"), 1000);
}

restartBtn.addEventListener("click", bootTypingTest);

downloadPdfBtn.addEventListener("click", () => {
    const targetElement = document.getElementById("printable-certificate");
    const configurations = {
        margin:       10,
        filename:     `SpeedyKeys_Certificate_${environment.username.replace(/\s+/g, '_')}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, logging: false },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'landscape' }
    };

    showToast("📥 Building high-resolution PDF document package structures...");
    html2pdf().set(configurations).from(targetElement).save()
        .then(() => showToast("<i class='fa-solid fa-cloud-arrow-down'></i> Document downloaded successfully."));
});


function fetchStorageLedger() {
    const rawLedgerData = localStorage.getItem("sk_master_durable_ledger");
    historicalDataLedger = rawLedgerData ? JSON.parse(rawLedgerData) : [];
}

function commitUserToLedgerStorage(userEnv) {
    fetchStorageLedger();
    const matchingIndex = historicalDataLedger.findIndex(item => item.name.toLowerCase() === userEnv.username.toLowerCase());
    
    if (matchingIndex === -1) {
        historicalDataLedger.push({
            timestamp: new Date().toLocaleString(),
            name: userEnv.username,
            language: userEnv.language,
            mode: userEnv.mode,
            wpm: 0,
            accuracy: 100
        });
        localStorage.setItem("sk_master_durable_ledger", JSON.stringify(historicalDataLedger));
    }
}

function updateHistoricalLedgerEntry(username, netWPM, accuracy) {
    fetchStorageLedger();
    const matchingIndex = historicalDataLedger.findIndex(item => item.name.toLowerCase() === username.toLowerCase());
    
    if (matchingIndex !== -1) {
        historicalDataLedger[matchingIndex].wpm = Math.max(historicalDataLedger[matchingIndex].wpm, netWPM);
        historicalDataLedger[matchingIndex].accuracy = accuracy;
        historicalDataLedger[matchingIndex].timestamp = new Date().toLocaleString();
    } else {
        historicalDataLedger.push({
            timestamp: new Date().toLocaleString(),
            name: username,
            language: environment.language,
            mode: environment.mode,
            wpm: netWPM,
            accuracy: accuracy
        });
    }
    localStorage.setItem("sk_master_durable_ledger", JSON.stringify(historicalDataLedger));
}

function buildLedgerTableUI() {
    fetchStorageLedger();
    ledgerDataRows.innerHTML = "";
    
    if (historicalDataLedger.length === 0) {
        ledgerDataRows.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-secondary);">No records located inside cluster ledger matrix.</td></tr>`;
        return;
    }

    historicalDataLedger.forEach(record => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${record.timestamp}</td>
            <td style="font-weight: 700; color: var(--accent);">${record.name}</td>
            <td>${record.language.toUpperCase()}</td>
            <td>${record.mode.toUpperCase()}</td>
            <td style="color: var(--success); font-weight: 700;">${record.wpm} WPM</td>
            <td>${record.accuracy}%</td>
        `;
        ledgerDataRows.appendChild(row);
    });
}

goToLedgerBtn.addEventListener("click", () => {
    buildLedgerTableUI();
    navigateToScreen("screen-ledger");
});

goToLedgerFromReg.addEventListener("click", () => {
    buildLedgerTableUI();
    navigateToScreen("screen-ledger");
});

ledgerBackBtn.addEventListener("click", () => {
    navigateToScreen("screen-reg");
});

purgeLedgerBtn.addEventListener("click", () => {
    if (confirm("CRITICAL WARNING: Wiping master ledger cannot be undone. Purge permanent database data cluster nodes?")) {
        localStorage.removeItem("sk_master_durable_ledger");
        historicalDataLedger = [];
        buildLedgerTableUI();
        showToast("🗑️ Permanent database records completely destroyed.");
    }
});


fetchStorageLedger();