const intro = document.getElementById("intro");
const welcome = document.getElementById("welcome");
const diagnosis = document.getElementById("diagnosis");

const imgInput = document.getElementById("imgInput");
const preview = document.getElementById("preview");
const result = document.getElementById("result");

const settingsBtn = document.getElementById("sidebarSettingsBtn");
const settingsPanel = document.getElementById("settingsPanel");

const darkToggle = document.getElementById("darkToggle");
const soundToggle = document.getElementById("soundToggle");
const tipsToggle = document.getElementById("tipsToggle");
const langSelect = document.getElementById("langSelect");

let soundEnabled = true;
let tipsEnabled = true;
let lang = "en";

/* LOAD */
function loadSettings(){
  const s = JSON.parse(localStorage.getItem("settings"));
  if(!s) return;

  darkToggle.checked = s.dark;
  soundToggle.checked = s.sound;
  tipsToggle.checked = s.tips;
  langSelect.value = s.lang;

  soundEnabled = s.sound;
  tipsEnabled = s.tips;
  lang = s.lang;

  if(s.dark) document.body.classList.add("dark");

  applyLanguage();
}

/* SAVE */
function saveSettings(){
  localStorage.setItem("settings", JSON.stringify({
    dark: darkToggle.checked,
    sound: soundEnabled,
    tips: tipsEnabled,
    lang: lang
  }));
}

/* NAV */
document.getElementById("continueBtn").onclick = ()=>{
  intro.classList.add("hidden");
  welcome.classList.remove("hidden");
  updateDots("welcome");
};

document.getElementById("start").onclick = ()=>{
  welcome.classList.add("hidden");
  diagnosis.classList.remove("hidden");
  updateDots("diagnosis");
};

window.goBack = function(page){
  document.querySelectorAll(".page").forEach(p => {
    if(p.id !== "login") p.classList.add("hidden");
  });
  document.getElementById(page).classList.remove("hidden");
  updateDots(page);
};

/* SETTINGS */
settingsBtn.onclick = ()=> settingsPanel.classList.toggle("hidden");

/* DARK */
darkToggle.onchange = ()=>{
  document.body.classList.toggle("dark");
  saveSettings();
};

/* LANGUAGE */
function applyLanguage(){
  const introText = document.getElementById("introText");
  const continueBtn = document.getElementById("continueBtn");
  const welcomeTitle = document.getElementById("welcomeTitle");
  const desc = document.getElementById("desc");
  const start = document.getElementById("start");
  const uploadTitle = document.getElementById("uploadTitle");
  const check = document.getElementById("check");

  if(lang==="ar"){
    if(introText) introText.innerText="اكتشف أمراض النبات بسهولة";
    if(continueBtn) continueBtn.innerText="استمرار";
    if(welcomeTitle) welcomeTitle.innerText="أهلاً 👋";
    if(desc) desc.innerText="ارفع صورة الورقة وسنساعدك في التشخيص بسهولة";
    if(start) start.innerText="ابدأ";
    if(uploadTitle) uploadTitle.innerText="ارفع الصورة";
    if(check) check.innerText="تشخيص";
  }else{
    if(introText) introText.innerText="Detect plant diseases easily!";
    if(continueBtn) continueBtn.innerText="Continue";
    if(welcomeTitle) welcomeTitle.innerText="Welcome 👋";
    if(desc) desc.innerText="Upload a plant leaf image and we will help you detect diseases easily.";
    if(start) start.innerText="Start Diagnosis";
    if(uploadTitle) uploadTitle.innerText="Upload Image";
    if(check) check.innerText="Diagnose";
  }
}

langSelect.onchange = ()=>{
  lang = langSelect.value;
  applyLanguage();
  saveSettings();
};

/* SOUND */
function sound(){
  if(!soundEnabled) return;
  const ctx = new AudioContext();
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.connect(g);
  g.connect(ctx.destination);
  g.gain.value = 0.05;
  o.start();
  o.stop(ctx.currentTime + 0.1);
}

soundToggle.onchange = ()=>{
  soundEnabled = soundToggle.checked;
  saveSettings();
};

document.addEventListener("click", (e)=>{
  if(e.target.tagName === "BUTTON") sound();
});

/* TIPS */
tipsToggle.onchange = ()=>{
  tipsEnabled = tipsToggle.checked;
  saveSettings();
};

/* IMAGE */
imgInput.onchange = ()=>{
  preview.src = URL.createObjectURL(imgInput.files[0]);
  preview.style.display = "block";
};

/* DATA */
const data = [
  {plant_en:"Tomato", plant_ar:"طماطم", problem_en:"Fungal infection", problem_ar:"فطري", treatment_en:"Use fungicide", treatment_ar:"مبيد فطري"},
  {plant_en:"Cucumber", plant_ar:"خيار", problem_en:"Nitrogen deficiency", problem_ar:"نقص نيتروجين", treatment_en:"Add fertilizer", treatment_ar:"سماد"},
  {plant_en:"Pepper", plant_ar:"فلفل", problem_en:"Whitefly attack", problem_ar:"حشرات", treatment_en:"Use insecticide", treatment_ar:"مبيد حشري"}
];

/* RESULT */
document.getElementById("check").onclick = ()=>{
  const r = data[Math.floor(Math.random()*data.length)];

  let html = `
    <div class="card glow" style="margin-top:15px;">
      <h3>🌿 ${lang==="en"?r.plant_en:r.plant_ar}</h3>
      <p>${lang==="en"?r.problem_en:r.problem_ar}</p>
      <p>${lang==="en"?r.treatment_en:r.treatment_ar}</p>
    </div>
  `;

  if(tipsEnabled){
    html += `
      <div class="card" style="margin-top:10px;">
        <h4>💡 ${lang==="en"?"Tips":"نصائح"}</h4>
        <p>${lang==="en"
          ?"Check your plant daily and avoid overwatering."
          :"افحص النبات يوميًا وتجنب الري الزائد."}
        </p>
      </div>
    `;
  }

  result.innerHTML = html;
};

/* FLOATING */
const icons = ["🍃","🌱","💧","🌿"];
const floatingContainer = document.getElementById("floatingContainer");

function createFloating(){
  if(!floatingContainer) return;
  const el = document.createElement("div");
  el.classList.add("floating");
  el.innerText = icons[Math.floor(Math.random()*icons.length)];
  el.style.left = Math.random()*100 + "vw";
  el.style.fontSize = (15 + Math.random()*25) + "px";

  let d = 5 + Math.random()*8;
  el.style.animationDuration = d + "s";

  floatingContainer.appendChild(el);
  setTimeout(()=>el.remove(), d*1000);
}

setInterval(createFloating, 300);

loadSettings();

function updateDots(page){
  document.querySelectorAll(".dot").forEach(d=>{
    d.classList.remove("active");
    if(d.dataset.page === page){
      d.classList.add("active");
    }
  });
  
  document.querySelectorAll(".sidebar-icon").forEach(i=>{
    i.classList.remove("active");
    if(i.dataset.page === page || (page === "welcome" && i.dataset.page==="intro") || (page === "diagnosis" && i.dataset.page==="intro")) {
      if(i.dataset.page === "intro") i.classList.add("active");
      if(i.dataset.page === page) i.classList.add("active");
    }
  });
}

// === NEW LOGIC: AUTH, FAVORITES, NOTES ===
let currentUser = localStorage.getItem("loggedInUser");
const loginPage = document.getElementById("login");
const mainApp = document.getElementById("mainApp");

window.addEventListener("load", ()=>{
  if (currentUser) {
    showMainApp();
  } else {
    loginPage.classList.remove("hidden");
  }
});

document.getElementById("loginBtn").onclick = ()=>{
  const email = document.getElementById("email").value.trim();
  const pass = document.getElementById("password").value.trim();
  if (email && pass) {
    localStorage.setItem("loggedInUser", email);
    currentUser = email;
    showMainApp();
  } else {
    alert(lang==="ar" ? "أدخل الإيميل والباسورد" : "Enter email & password");
  }
};

document.getElementById("logoutBtn").onclick = ()=>{
  localStorage.removeItem("loggedInUser");
  currentUser = null;
  mainApp.classList.add("hidden");
  loginPage.classList.remove("hidden");
  document.getElementById("email").value = '';
  document.getElementById("password").value = '';
};

function showMainApp() {
  loginPage.classList.add("hidden");
  mainApp.classList.remove("hidden");
  document.getElementById("profileEmail").innerText = currentUser;
  loadFavorites();
  loadNotes();
  loadReminders();
  loadWeather();
  renderEncyclopedia();
  loadDailyTip();
  renderCalendar();
  loadVirtualGarden();
  updateDots("intro");
}

/* SIDEBAR NAVIGATION */
document.querySelectorAll(".sidebar-icon").forEach(icon => {
  icon.addEventListener("click", () => {
    const target = icon.dataset.page;
    if (target) {
      goBack(target);
    }
  });
});

/* DOTS NAVIGATION */
document.querySelectorAll(".dot").forEach(dot => {
  dot.addEventListener("click", () => {
    const target = dot.dataset.page;
    if (target) {
      goBack(target);
    }
  });
});

/* FAVORITES */
function loadFavorites() {
  const favs = JSON.parse(localStorage.getItem(`favs_${currentUser}`) || "[]");
  const favList = document.getElementById("favList");
  favList.innerHTML = "";
  favs.forEach((fav, index) => {
    const defaultImg = "https://images.unsplash.com/photo-1595988587122-f90b1bf599e6?auto=format&fit=crop&w=300&q=80"; 
    const imgUrl = fav.img || defaultImg;
    const div = document.createElement("div");
    div.className = "fav-item";
    div.innerHTML = `
      <img src="${imgUrl}" alt="${fav.name}">
      <h4>${fav.name}</h4>
      <button onclick="removeFavorite(${index})">${lang==="ar"?"حذف":"Remove"}</button>
    `;
    favList.appendChild(div);
  });
}

document.getElementById("addFavBtn").onclick = () => {
  const name = document.getElementById("favName").value.trim();
  const img = document.getElementById("favImgUrl").value.trim();
  if (name) {
    const favs = JSON.parse(localStorage.getItem(`favs_${currentUser}`) || "[]");
    favs.push({ name, img });
    localStorage.setItem(`favs_${currentUser}`, JSON.stringify(favs));
    document.getElementById("favName").value = "";
    document.getElementById("favImgUrl").value = "";
    loadFavorites();
  }
};

window.removeFavorite = (index) => {
  const favs = JSON.parse(localStorage.getItem(`favs_${currentUser}`) || "[]");
  favs.splice(index, 1);
  localStorage.setItem(`favs_${currentUser}`, JSON.stringify(favs));
  loadFavorites();
};

/* NOTES */
function loadNotes() {
  const notes = JSON.parse(localStorage.getItem(`notes_${currentUser}`) || "[]");
  const notesListContainer = document.getElementById("notesList");
  notesListContainer.innerHTML = "";
  notes.forEach((note, index) => {
    const div = document.createElement("div");
    div.className = "note-item";
    const formattedText = note.text.replace(/\n/g, '<br>');
    div.innerHTML = `
      <div class="note-date">${new Date(note.date).toLocaleString()}</div>
      <div>${formattedText}</div>
      <button onclick="removeNote(${index})">${lang==="ar"?"حذف":"Delete"}</button>
    `;
    notesListContainer.appendChild(div);
  });
}

document.getElementById("addNoteBtn").onclick = () => {
  const text = document.getElementById("noteText").value.trim();
  if (text) {
    const notes = JSON.parse(localStorage.getItem(`notes_${currentUser}`) || "[]");
    notes.push({ text, date: new Date().toISOString() });
    localStorage.setItem(`notes_${currentUser}`, JSON.stringify(notes));
    document.getElementById("noteText").value = "";
    loadNotes();
  }
};

window.removeNote = (index) => {
  const notes = JSON.parse(localStorage.getItem(`notes_${currentUser}`) || "[]");
  notes.splice(index, 1);
  localStorage.setItem(`notes_${currentUser}`, JSON.stringify(notes));
  loadNotes();
};

/* === WEATHER WIDGET === */
async function loadWeather() {
  const weatherInfo = document.getElementById("weatherInfo");
  try {
    // Defaulting to Cairo coordinates for simplicity
    const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=30.0444&longitude=31.2357&current_weather=true");
    const data = await res.json();
    const temp = data.current_weather.temperature;
    
    let advice = temp > 30 
      ? (lang === "ar" ? "الجو حار، لا تنس ري النباتات!" : "It's hot, don't forget to water!") 
      : (lang === "ar" ? "الطقس معتدل اليوم للزراعة." : "Perfect weather for gardening.");
      
    weatherInfo.innerHTML = `
      <div style="font-size: 24px; margin: 10px 0;">${temp}°C 🌡️</div>
      <p style="font-size: 14px; margin: 0; color: #888;">${advice}</p>
    `;
  } catch (e) {
    weatherInfo.innerText = lang === "ar" ? "تعذر تحميل الطقس" : "Could not load weather";
  }
}

/* === ENCYCLOPEDIA === */
const encycData = [
  { name: "Tomato (طماطم)", img: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=300&q=80", sun: "☀️ Full Sun", water: "💧 Every 1-2 days" },
  { name: "Mint (نعناع)", img: "https://images.unsplash.com/photo-1628156360098-b996a4066124?auto=format&fit=crop&w=300&q=80", sun: "⛅ Partial Shade", water: "💧 Every 2 days" },
  { name: "Lavender (لافندر)", img: "https://images.unsplash.com/photo-1595988587122-f90b1bf599e6?auto=format&fit=crop&w=300&q=80", sun: "☀️ Full Sun", water: "💧 When soil is dry" },
  { name: "Aloe Vera (صبار)", img: "https://images.unsplash.com/photo-1596547609652-9cb5d8d736bb?auto=format&fit=crop&w=300&q=80", sun: "☀️ Bright Indirect", water: "💧 Every 2 weeks" }
];

function renderEncyclopedia() {
  const list = document.getElementById("encycList");
  if(!list) return;
  list.innerHTML = "";
  encycData.forEach(p => {
    const div = document.createElement("div");
    div.className = "fav-item"; // reusing the fav-item css
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h4 style="margin:5px 0;">${p.name}</h4>
      <p style="font-size:12px; margin:2px 0;">${p.sun}</p>
      <p style="font-size:12px; margin:2px 0; font-weight:bold; color:#2a9d8f;">${p.water}</p>
    `;
    list.appendChild(div);
  });
}

/* === WATERING REMINDERS === */
function loadReminders() {
  const rems = JSON.parse(localStorage.getItem(`rems_${currentUser}`) || "[]");
  const list = document.getElementById("remindersList");
  if(!list) return;
  list.innerHTML = "";
  rems.forEach((rem, index) => {
    const div = document.createElement("div");
    div.className = "rem-item";
    div.innerHTML = `
      <div>
        <strong>${rem.name}</strong><br>
        <span style="font-size:11px; color:#888;">${lang==="ar"?"كل":"Every"} ${rem.days} ${lang==="ar"?"أيام":"days"}</span>
      </div>
      <button onclick="removeReminder(${index})">✔️</button>
    `;
    list.appendChild(div);
  });
}

document.getElementById("addRemBtn").onclick = () => {
  const name = document.getElementById("remName").value.trim();
  const days = document.getElementById("remDays").value.trim();
  if (name && days) {
    const rems = JSON.parse(localStorage.getItem(`rems_${currentUser}`) || "[]");
    rems.push({ name, days });
    localStorage.setItem(`rems_${currentUser}`, JSON.stringify(rems));
    document.getElementById("remName").value = "";
    document.getElementById("remDays").value = "";
    loadReminders();
  } else {
    alert(lang==="ar" ? "أدخل اسم النبات وعدد الأيام" : "Enter plant name and days");
  }
};

window.removeReminder = (index) => {
  const rems = JSON.parse(localStorage.getItem(`rems_${currentUser}`) || "[]");
  rems.splice(index, 1);
  localStorage.setItem(`rems_${currentUser}`, JSON.stringify(rems));
  loadReminders();
};

/* === 1. DAILY TIP === */
const dailyTips = [
  "Water plants early in the morning.",
  "Check the leaves for pests daily.",
  "Overwatering is the #1 killer of indoor plants.",
  "Ensure pots have proper drainage.",
  "Rotate your pots so plants grow straight.",
  "Use natural compost for better soil.",
  "Wipe dust off indoor plant leaves.",
  "Don't fertilize a dry plant.",
  "Prune dead leaves to encourage growth.",
  "Yellow leaves often mean too much water."
];

function loadDailyTip() {
  const tipEl = document.getElementById("dailyTipText");
  if(!tipEl) return;
  // Use current day of the month to pick a tip (1-31), cycling through the array
  const day = new Date().getDate();
  const index = day % dailyTips.length;
  tipEl.innerText = dailyTips[index];
}

/* === 2. FERTILIZER CALCULATOR === */
const calcBtn = document.getElementById("calcBtn");
if (calcBtn) {
  calcBtn.onclick = () => {
    const area = parseFloat(document.getElementById("calcArea").value);
    const cropFeed = parseFloat(document.getElementById("calcCrop").value);
    const resultEl = document.getElementById("calcResult");
    
    if (isNaN(area) || area <= 0) {
      resultEl.innerText = lang === "ar" ? "أدخل مساحة صحيحة" : "Enter a valid area";
      return;
    }
    
    // Simple mock formula: area * crop feed factor * 50 grams
    const totalFertilizer = (area * cropFeed * 50).toFixed(0);
    const totalWater = (area * cropFeed * 2).toFixed(1);
    
    if (lang === "ar") {
      resultEl.innerHTML = `تحتاج حوالي <br>🌱 ${totalFertilizer} جرام سماد<br>💧 ${totalWater} لتر ماء`;
    } else {
      resultEl.innerHTML = `You need approx:<br>🌱 ${totalFertilizer}g fertilizer<br>💧 ${totalWater}L water`;
    }
  };
}

/* === 3. SEASONAL CALENDAR === */
const calendarCrops = {
  // Spring/Summer
  3: ["Tomato", "Cucumber", "Pepper", "Watermelon"],
  4: ["Tomato", "Cucumber", "Pepper", "Watermelon"],
  5: ["Tomato", "Cucumber", "Pepper", "Eggplant"],
  6: ["Corn", "Okra", "Eggplant"],
  7: ["Corn", "Okra", "Sweet Potato"],
  8: ["Corn", "Sweet Potato"],
  // Autumn/Winter
  9: ["Lettuce", "Cabbage", "Carrot", "Spinach"],
  10: ["Lettuce", "Cabbage", "Carrot", "Onion"],
  11: ["Peas", "Garlic", "Onion", "Spinach"],
  12: ["Peas", "Garlic", "Broad Beans"],
  0: ["Peas", "Broad Beans", "Cabbage"],
  1: ["Potato", "Lettuce", "Carrot"],
  2: ["Potato", "Tomato", "Pepper"]
};

function renderCalendar() {
  const monthNamesEn = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const monthNamesAr = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  
  const currentMonth = new Date().getMonth(); // 0 - 11
  const mName = lang === "ar" ? monthNamesAr[currentMonth] : monthNamesEn[currentMonth];
  
  const titleEl = document.getElementById("currentMonthName");
  if(titleEl) titleEl.innerText = mName;
  
  const list = document.getElementById("calendarList");
  if(!list) return;
  list.innerHTML = "";
  
  const crops = calendarCrops[currentMonth] || ["Herbs", "Microgreens"];
  crops.forEach(crop => {
    const div = document.createElement("div");
    div.className = "fav-item"; // reusing card style
    div.innerHTML = `
      <div style="font-size:40px; margin:10px 0;">🌱</div>
      <h4>${crop}</h4>
    `;
    list.appendChild(div);
  });
}

/* === 4. VIRTUAL GARDEN === */
function loadVirtualGarden() {
  const gardenList = document.getElementById("vgList");
  if(!gardenList) return;
  
  const garden = JSON.parse(localStorage.getItem(`garden_${currentUser}`) || "[]");
  gardenList.innerHTML = "";
  
  const now = Date.now();
  
  garden.forEach((plant, index) => {
    // Calculate days passed
    const msPassed = now - plant.plantedAt;
    const daysPassed = Math.floor(msPassed / (1000 * 60 * 60 * 24));
    
    let icon = "🌰"; // Seed
    let stageText = lang === "ar" ? "بذرة" : "Seed";
    
    if (daysPassed >= 3 && daysPassed < 8) {
      icon = "🌱";
      stageText = lang === "ar" ? "برعم" : "Sprout";
    } else if (daysPassed >= 8) {
      icon = "🌿";
      stageText = lang === "ar" ? "نبات كامل" : "Full Plant";
    }
    
    const div = document.createElement("div");
    div.className = "fav-item";
    div.innerHTML = `
      <div style="font-size:50px; margin:10px 0;">${icon}</div>
      <h4 style="margin:5px 0;">${plant.name}</h4>
      <p style="font-size:12px; margin:2px 0;">${stageText}</p>
      <p style="font-size:10px; color:#888;">Day ${daysPassed}</p>
      <button onclick="removeVgPlant(${index})" style="background:#e63946; margin-top:5px;">${lang==="ar"?"إزالة":"Remove"}</button>
    `;
    gardenList.appendChild(div);
  });
}

document.getElementById("addVgBtn").onclick = () => {
  const name = document.getElementById("vgName").value.trim();
  if (name) {
    const garden = JSON.parse(localStorage.getItem(`garden_${currentUser}`) || "[]");
    garden.push({ name, plantedAt: Date.now() });
    localStorage.setItem(`garden_${currentUser}`, JSON.stringify(garden));
    document.getElementById("vgName").value = "";
    loadVirtualGarden();
  }
};

window.removeVgPlant = (index) => {
  const garden = JSON.parse(localStorage.getItem(`garden_${currentUser}`) || "[]");
  garden.splice(index, 1);
  localStorage.setItem(`garden_${currentUser}`, JSON.stringify(garden));
  loadVirtualGarden();
};

// Cheat button to fast forward time by 3 days for testing!
document.getElementById("cheatVgBtn").onclick = () => {
  const garden = JSON.parse(localStorage.getItem(`garden_${currentUser}`) || "[]");
  const threeDaysMs = 3 * 24 * 60 * 60 * 1000;
  garden.forEach(plant => {
    plant.plantedAt -= threeDaysMs; // Make it 3 days older
  });
  localStorage.setItem(`garden_${currentUser}`, JSON.stringify(garden));
  loadVirtualGarden();
};