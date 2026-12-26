"use strict";

/* Materi pengenalan huruf dan latihan dasar. Audio Speech Synthesis bersifat bantuan,
   bukan pengganti contoh makhraj/tajwid dari guru atau rekaman qari tepercaya. */
const hijaiyah = [
  ["ا","Alif","Alif"],["ب","Ba","Ba"],["ت","Ta","Ta"],["ث","Tsa","Tsa"],
  ["ج","Jim","Jim"],["ح","Ha","Ha"],["خ","Kha","Kha"],["د","Dal","Dal"],
  ["ذ","Dzal","Dzal"],["ر","Ra","Ra"],["ز","Zai","Zai"],["س","Sin","Sin"],
  ["ش","Syin","Syin"],["ص","Shad","Shad"],["ض","Dhad","Dhad"],["ط","Tha","Tha"],
  ["ظ","Zha","Zha"],["ع","‘Ain","Ain"],["غ","Ghain","Ghain"],["ف","Fa","Fa"],
  ["ق","Qaf","Qaf"],["ك","Kaf","Kaf"],["ل","Lam","Lam"],["م","Mim","Mim"],
  ["ن","Nun","Nun"],["و","Wau","Wau"],["ه","Ha","Ha"],["ء","Hamzah","Hamzah"],["ي","Ya","Ya"]
];
const harakat = [
  ["َ","Fathah","a","بَ"],["ِ","Kasrah","i","بِ"],["ُ","Dhammah","u","بُ"],
  ["ً","Fathatain","an","بً"],["ٍ","Kasratain","in","بٍ"],["ٌ","Dhamatain","un","بٌ"],
  ["ْ","Sukun","mati","بْ"],["ّ","Tasydid","dobel/tekan","بّ"]
];
const practiceSyllables = [
  ["بَ","Ba dengan fathah","ba"],["بِ","Bi dengan kasrah","bi"],["بُ","Bu dengan dhammah","bu"],
  ["تَ","Ta dengan fathah","ta"],["تِ","Ti dengan kasrah","ti"],["تُ","Tu dengan dhammah","tu"],
  ["مَ","Ma dengan fathah","ma"],["مِ","Mi dengan kasrah","mi"],["مُ","Mu dengan dhammah","mu"],
  ["نَ","Na dengan fathah","na"],["نِ","Ni dengan kasrah","ni"],["نُ","Nu dengan dhammah","nu"],
  ["لَ","La dengan fathah","la"],["لِ","Li dengan kasrah","li"],["لُ","Lu dengan dhammah","lu"],
  ["سَ","Sa dengan fathah","sa"],["سِ","Si dengan kasrah","si"],["سُ","Su dengan dhammah","su"],
  ["كَ","Ka dengan fathah","ka"],["كِ","Ki dengan kasrah","ki"],["كُ","Ku dengan dhammah","ku"]
];
const readingItems = [
  ["بَتَ","Ba-ta","Latihan membaca dua bunyi."],
  ["مَنَ","Ma-na","Baca perlahan dari kanan ke kiri."],
  ["كَتَبَ","Ka-ta-ba","Perhatikan setiap harakat."],
  ["دَرَسَ","Da-ra-sa","Dengarkan, lalu tirukan."],
  ["سَمِعَ","Sa-mi-‘a","Baca dengan tenang."],
  ["نَصَرَ","Na-sha-ra","Coba baca tanpa terburu-buru."],
  ["رَحْمَةٌ","Rahmatun","Perhatikan sukun dan tanwin."]
];
const surahs = [
  {name:"Al-Fatihah",arabic:"الْفَاتِحَة",verses:[
    "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
    "الرَّحْمَٰنِ الرَّحِيمِ",
    "مَالِكِ يَوْمِ الدِّينِ",
    "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
    "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
    "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ"
  ]},
  {name:"Al-Kautsar",arabic:"الْكَوْثَر",verses:["إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ","فَصَلِّ لِرَبِّكَ وَانْحَرْ","إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ"]},
  {name:"Al-‘Ashr",arabic:"الْعَصْر",verses:["وَالْعَصْرِ","إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ","إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ"]},
  {name:"An-Nashr",arabic:"النَّصْر",verses:["إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ","وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا","فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ إِنَّهُ كَانَ تَوَّابًا"]},
  {name:"Al-Ikhlas",arabic:"الْإِخْلَاص",verses:["قُلْ هُوَ اللَّهُ أَحَدٌ","اللَّهُ الصَّمَدُ","لَمْ يَلِدْ وَلَمْ يُولَدْ","وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ"]},
  {name:"Al-Falaq",arabic:"الْفَلَق",verses:["قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ","مِنْ شَرِّ مَا خَلَقَ","وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ","وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ","وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ"]},
  {name:"An-Nas",arabic:"النَّاس",verses:["قُلْ أَعُوذُ بِرَبِّ النَّاسِ","مَلِكِ النَّاسِ","إِلَٰهِ النَّاسِ","مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ","الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ","مِنَ الْجِنَّةِ وَالنَّاسِ"]}
];

const $ = id => document.getElementById(id);
const pages = ["homePage","lessonPage","surahListPage","surahPage"];
let mode = "letters", index = 0, activeSurah = 0;
let historyStack = [];
let currentItems = [];
let completed = new Set(JSON.parse(localStorage.getItem("mengaji-completed") || "[]"));

function stopVoice(){ if ("speechSynthesis" in window) window.speechSynthesis.cancel(); }
function say(text, lang="ar") {
  if (!("speechSynthesis" in window)) {
    announce("Fitur suara tidak tersedia di perangkat ini. Minta Ayah/Bunda memberi contoh bacaan.");
    return;
  }
  stopVoice();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 0.68;
  utterance.pitch = 1;
  const voices = speechSynthesis.getVoices();
  const voice = voices.find(v => v.lang.toLowerCase().startsWith("ar"));
  if (voice) utterance.voice = voice;
  utterance.onerror = () => announce("Suara perangkat tidak tersedia. Silakan gunakan contoh dari guru mengaji.");
  speechSynthesis.speak(utterance);
}
function announce(msg){ $("statusMessage").textContent = msg; }
function showPage(id, push=true) {
  if (push) {
    const visible = pages.find(p => !$ (p).hidden);
    if (visible) historyStack.push({page:visible, mode, index, activeSurah});
  }
  pages.forEach(p => $(p).hidden = p !== id);
  $("backButton").hidden = id === "homePage";
  stopVoice();
}
function goHome(){ historyStack=[]; showPage("homePage", false); updateHomeProgress(); }
function openLesson(nextMode) {
  mode = nextMode; index = 0;
  currentItems = buildItems(mode);
  showPage("lessonPage");
  renderLesson();
}
function buildItems(which) {
  if (which === "letters") return hijaiyah.map((h,i)=>({
    main:h[0], title:"Huruf "+h[1], subtitle:"Kenali bentuk dan nama huruf "+h[1]+".",
    label:"NAMA HURUF", detail:h[1], sub:"Dengarkan nama huruf, lalu tirukan.", speech:h[2], key:"letter-"+i
  }));
  if (which === "harakat") return harakat.map((h,i)=>({
    main:h[3], title:h[1], subtitle:"Tanda baca "+h[1]+".",
    label:"CONTOH BUNYI", detail:"بَ بِ بُ", sub:"Contoh ditampilkan dengan huruf Ba.", speech:"ba, bi, bu", key:"harakat-"+i
  })).map((item,i)=>({...item, main:harakat[i][3], detail:harakat[i][1]+" · bunyi "+harakat[i][2], speech:harakat[i][3]}));
  if (which === "spelling") return practiceSyllables.map((s,i)=>({
    main:s[0], title:"Bunyi "+s[1].split(" ")[0], subtitle:s[1]+".",
    label:"CARA MEMBACA", detail:s[1], sub:"Perhatikan huruf dan tanda baca.", speech:s[0], key:"spell-"+i
  }));
  return readingItems.map((r,i)=>({
    main:r[0], title:"Latihan "+(i+1), subtitle:r[2],
    label:"BACAAN LATIHAN", detail:r[1], sub:"Baca dari kanan ke kiri.", speech:r[0], key:"read-"+i
  }));
}
function renderLesson(){
  if (!currentItems.length) return;
  index = Math.max(0, Math.min(index, currentItems.length-1));
  const item = currentItems[index];
  const labels = {letters:"MENGENAL HURUF HIJAIYAH",harakat:"MENGENAL HARAKAT",spelling:"MENGEJA DAN MERANGKAI",reading:"LATIHAN MEMBACA"};
  $("lessonEyebrow").textContent = labels[mode];
  $("lessonTitle").textContent = item.title;
  $("lessonSubtitle").textContent = item.subtitle;
  $("bigLetter").textContent = item.main;
  $("exampleIcon").textContent = mode==="letters" ? "✨" : mode==="harakat" ? "🪄" : "🔎";
  $("exampleLabel").textContent = item.label;
  $("exampleText").textContent = item.detail;
  $("exampleSubtext").textContent = item.sub;
  $("soundCard").onclick = () => { say(item.speech); completed.add(item.key); saveProgress(); };
  $("soundCard").setAttribute("aria-label","Dengarkan "+item.title);
  $("progressText").textContent = `${index+1} dari ${currentItems.length}`;
  const pct = Math.round((index+1)/currentItems.length*100);
  $("progressPercent").textContent = pct+"%";
  $("progressFill").style.width = pct+"%";
  $("prevButton").disabled = index===0;
  $("nextButton").disabled = index===currentItems.length-1;
  $("lessonTip").textContent = mode==="letters"
    ? "🌟 Dengarkan nama hurufnya. Minta Ayah/Bunda mencontohkan makhrajnya."
    : "🌟 Pelan-pelan saja. Dengarkan, perhatikan tanda baca, lalu tirukan.";
  $("extraPractice").hidden = true;
}
function moveLesson(step){
  const next = index + step;
  if(next < 0 || next >= currentItems.length) return;
  stopVoice(); index = next; renderLesson();
}
function openSurahList(){ showPage("surahListPage"); renderSurahList(); }
function renderSurahList(){
  const root=$("surahCards"); root.replaceChildren();
  surahs.forEach((s,i)=>{
    const btn=document.createElement("button"); btn.type="button"; btn.className="surah-card";
    const name=document.createElement("strong"); name.textContent=s.name;
    const arabic=document.createElement("span"); arabic.className="arabic"; arabic.lang="ar"; arabic.dir="rtl"; arabic.textContent=s.arabic;
    const meta=document.createElement("small"); meta.textContent=s.verses.length+" ayat · Tekan untuk membuka";
    btn.append(name,arabic,meta); btn.addEventListener("click",()=>openSurah(i)); root.append(btn);
  });
}
function openSurah(i){
  activeSurah=i; showPage("surahPage"); renderSurah();
}
function renderSurah(){
  const s=surahs[activeSurah];
  $("surahTitle").textContent=s.name; $("surahArabicName").textContent=s.arabic;
  const root=$("ayahList"); root.replaceChildren();
  s.verses.forEach((verse,i)=>{
    const btn=document.createElement("button"); btn.type="button"; btn.className="ayah-card";
    const arabic=document.createElement("span"); arabic.className="ayah-arabic arabic"; arabic.lang="ar"; arabic.dir="rtl"; arabic.textContent=verse;
    const meta=document.createElement("small"); meta.textContent="Ayat "+(i+1)+" · Tekan untuk mendengarkan";
    btn.append(arabic,meta); btn.addEventListener("click",()=>say(verse));
    root.append(btn);
  });
  $("surahPlayAll").onclick=()=>{
    const text=s.verses.join(" ۝ ");
    say(text);
  };
}
function goBack(){
  stopVoice();
  const previous=historyStack.pop();
  if(!previous){goHome();return;}
  mode=previous.mode; index=previous.index; activeSurah=previous.activeSurah;
  pages.forEach(p=>$(p).hidden=p!==previous.page);
  $("backButton").hidden=previous.page==="homePage";
  if(previous.page==="lessonPage"){currentItems=buildItems(mode);renderLesson();}
  if(previous.page==="surahListPage") renderSurahList();
}
function saveProgress(){
  localStorage.setItem("mengaji-completed",JSON.stringify([...completed]));
  updateHomeProgress();
}
function updateHomeProgress(){
  const total=hijaiyah.length+harakat.length+practiceSyllables.length+readingItems.length;
  const count=completed.size;
  $("homeProgressText").textContent=count ? `${count} bagian sudah kamu dengarkan. Hebat!` : "Yuk mulai petualangan mengaji!";
  $("homeProgressFill").style.width=Math.min(100,Math.round(count/total*100))+"%";
}

document.querySelectorAll("[data-go]").forEach(btn=>btn.addEventListener("click",()=>{
  const target=btn.dataset.go;
  if(target==="surahs") openSurahList(); else openLesson(target);
}));
$("brandHome").addEventListener("click",goHome);
$("backButton").addEventListener("click",goBack);
$("prevButton").addEventListener("click",()=>moveLesson(-1));
$("nextButton").addEventListener("click",()=>moveLesson(1));
$("surahPlayAll").addEventListener("click",()=>{});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("backButton").hidden)goBack();});
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopVoice();});
window.addEventListener("beforeunload",stopVoice);
updateHomeProgress();
