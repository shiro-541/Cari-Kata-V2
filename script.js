const levelData = {
    1: { theme: "Tata Surya", words: ["MATAHARI", "MERKURIUS", "VENUS", "BUMI", "MARS", "JUPITER", "SATURNUS", "URANUS", "NEPTUNUS", "ORBIT", "PLANET", "METEOR", "GALAKSI", "BULAN", "GRAVITASI"] },
    2: { theme: "Pahlawan Nasional", words: ["SOEKARNO", "HATTA", "KARTINI", "DIPONEGORO", "SUDIRMAN", "PATTIMURA", "HASANUDDIN", "SYAHRIR", "ANTASARI", "UDAYANA", "BONJOL", "TOMO", "WAHID", "SARTIKA", "MAMUJO"] },
    3: { theme: "Organ Tubuh", words: ["JANTUNG", "PARUPARU", "LAMBUNG", "GINJAL", "HATI", "OTAK", "DARAH", "USUS", "TULANG", "SARAF", "OTOT", "KULIT", "SENDI", "PANKREAS", "MATA"] },
    4: { theme: "Ibu Kota Dunia", words: ["JAKARTA", "TOKYO", "LONDON", "PARIS", "ROMA", "BERLIN", "SEOUL", "BANGKOK", "MOSKOW", "KAIRO", "MADRID", "OTTAWA", "CANBERRA", "RIYADH", "VIENNA"] },
    5: { theme: "Hewan Mamalia", words: ["GAJAH", "HARIMAU", "SINGA", "PAUS", "LUMALUMA", "KUCING", "ANJING", "KUDA", "SAPI", "KAMBING", "MONYET", "RUSA", "BERUANG", "KELINCI", "TUPAI", "KIJANG"] },
    6: { theme: "Unsur Kimia", words: ["HIDROGEN", "OKSIGEN", "KARBON", "NITROGEN", "EMAS", "PERAK", "BESI", "TEMBAGA", "HELIUM", "KALSIUM", "ALUMUNIUM", "SULFUR", "FOSFOR", "NEON", "NIKEL"] },
    7: { theme: "Negara ASEAN", words: ["INDONESIA", "MALAYSIA", "SINGAPURA", "THAILAND", "FILIPINA", "VIETNAM", "BRUNEI", "MYANMAR", "KAMBOJA", "LAOS", "TIMORLESTE", "ASEAN", "HANOI", "MANILA", "JAKARTA"] },
    8: { theme: "Alat Musik", words: ["GITAR", "PIANO", "BIOLA", "DRUM", "SERULING", "SAKSOFON", "HARPA", "TROMPET", "ANGKLUNG", "GAMELAN", "REBANA", "KECAPI", "SASANDO", "CELLO", "ORGAN"] },
    9: { theme: "Benua & Samudra", words: ["ASIA", "AFRIKA", "EROPA", "AMERIKA", "AUSTRALIA", "ANTARKTIKA", "PASIFIK", "ATLANTIK", "HINDIA", "ARKTIK", "SAMUDRA", "BENUA", "DUNIA", "GLOBAL", "PETA"] },
    10: { theme: "Fisika Dasar", words: ["ENERGI", "USAHA", "DAYA", "GAYA", "MAGNET", "LISTRIK", "CAHAYA", "BUNYI", "PANAS", "MASSA", "BERAT", "TEKANAN", "GESEK", "PEGAS", "ATOM"] },
    11: { theme: "Bagian Tumbuhan", words: ["AKAR", "BATANG", "DAUN", "BUNGA", "BIJI", "BUAH", "KLOROFIL", "STOMATA", "XILEM", "FLOEM", "KAMBIUM", "PUTIK", "BENANGSARI", "SPORA", "KELOPAK"] },
    12: { theme: "Istilah Matematika", words: ["TAMBAH", "KURANG", "KALI", "BAGI", "PERSEN", "PECAHAN", "SUDUT", "GARIS", "BIDANG", "VOLUME", "KELILING", "AKAR", "LOGIKA", "HIMPUNAN", "MATRIKS"] },
    13: { theme: "Teknologi Komputer", words: ["SOFTWARE", "HARDWARE", "INTERNET", "DATA", "MEMORI", "SERVER", "JARINGAN", "MOUSE", "KEYBOARD", "MONITOR", "BROWSER", "CODING", "DATABASE", "VIRTUAL", "SISTEM"] },
    14: { theme: "Seni Budaya", words: ["BATIK", "WAYANG", "TARIAN", "LUKISAN", "PATUNG", "TEATER", "MUSIK", "ADAT", "RUMAH", "KULINER", "CANDI", "UKIRAN", "ANYAMAN", "TOPENG", "MOTIF"] },
    15: { theme: "Istilah Ekonomi", words: ["PASAR", "UANG", "SAHAM", "BANK", "INFLASI", "MODAL", "LABA", "RUGI", "HARGA", "PAJAK", "EKSPOR", "IMPOR", "BISNIS", "KONSUMSI", "PRODUKSI"] },
    16: { theme: "Cabang Olahraga", words: ["SEPAKBOLA", "BASKET", "VOLI", "TENIS", "RENANG", "LARI", "SENAM", "SILAT", "ATLETIK", "STADION", "WASIT", "MEDALI", "JUARA", "GOLF", "BADMINTON"] },
    17: { theme: "Gejala Alam", words: ["HUJAN", "PELANGI", "GEMPA", "TSUNAMI", "ERUPSI", "BADAI", "PETIR", "BANJIR", "LONGSOR", "KEMARAU", "ANGIN", "TOPAN", "KABUT", "MENDUNG", "PANAS"] },
    18: { theme: "Provinsi Indonesia", words: ["BANTEN", "JAKARTA", "LAMPUNG", "JAMBI", "BENGKULU", "BALI", "PAPUA", "MALUKU", "SULAWESI", "KALIMANTAN", "SUMATERA", "GORONTALO", "MADURA", "BANGKA", "RIAU"] },
    19: { theme: "Astronomi Lanjut", words: ["SUPERNOVA", "NEBULA", "QUASAR", "SIDERIS", "EKLIPTIKA", "TELESKOP", "ASTRONOT", "ROKET", "SINGULARITAS", "KOSMOS", "ZENIT", "STELAR", "KLUSTER", "NOVA", "PULSAR"] },
    20: { theme: "Lingkungan Hidup", words: ["ORGANIK", "KOMPOS", "SAMPAH", "OZON", "IKLIM", "POLUSI", "REBOISASI", "SOLAR", "LIMBAH", "ALAM", "LESTARI", "HIJAU", "HIDROPONIK", "EKOLOGI", "DAURULANG"] },
    21: { theme: "Geografi Fisik", words: ["GUNUNG", "SUNGAI", "DANAU", "RAWA", "LEMBAH", "PANTAI", "TELUK", "GURUN", "HUTAN", "DELTA", "EROSI", "GLETSIER", "VULKANIK", "PLATEAU", "SELANDIA"] },
    22: { theme: "Ilmuwan Dunia", words: ["EINSTEIN", "NEWTON", "EDISON", "TESLA", "GALILEO", "DARWIN", "BELL", "PASTEUR", "CURIE", "WRIGHT", "NOBEL", "WATT", "MORSE", "FARADAY", "DAVINCI"] },
    23: { theme: "Sastra Indonesia", words: ["PUISI", "PROSA", "NARASI", "DIKSI", "MAJAS", "SINONIM", "ANTONIM", "PARAGRAF", "KALIMAT", "NOVEL", "CERPEN", "DRAMA", "SATIR", "RIMA", "SAJAK"] },
    24: { theme: "Mitologi Dunia", words: ["ZEUS", "HERA", "POSEIDON", "ATHENA", "APOLLO", "ARES", "HADES", "HERMES", "ARTEMIS", "PERSEUS", "HERCULES", "MEDUSA", "TITAN", "OLYMPUS", "PEGASUS"] },
    25: { theme: "Pelajaran Sejarah", words: ["KERAJAAN", "PRASASTI", "KOLONIAL", "REFORMASI", "PROKLAMASI", "AGRESI", "INSIDEN", "KONGRES", "PIRAMIDA", "FIRAUN", "ROMAWI", "CAESAR", "VIKING", "SAMURAI", "REVOLUSI"] },
    26: { theme: "Kesehatan & Gizi", words: ["VITAMIN", "MINERAL", "PROTEIN", "LEMAK", "KALORI", "NUTRISI", "DIET", "OBESITAS", "ANEMIA", "IMUNITAS", "VAKSIN", "VIRUS", "BAKTERI", "HIDRASI", "KULINER"] },
    27: { theme: "Zat Kimia", words: ["LARUTAN", "CAMPURAN", "SENYAWA", "MOLEKUL", "REAKSI", "ASAM", "BASA", "GARAM", "KRISTAL", "GAS", "CAIR", "PADAT", "LOGAM", "NONLOGAM", "PERIODIK"] },
    28: { theme: "Ekosistem Laut", words: ["KORAL", "PLANKTON", "TERUMBU", "PALUNG", "PASANG", "SURUT", "MANGROVE", "ABISAL", "PELAGIK", "BENTIK", "LUMUT", "GURITA", "HIU", "PAUS", "PENYU"] },
    29: { theme: "Seni Musik", words: ["NOTASI", "MELODI", "RITME", "TEMPO", "DINAMIKA", "HARMONI", "CHORD", "SKALA", "VOKAL", "PADUAN", "KONSER", "OPERA", "JAZZ", "KLASIK", "POPULER"] },
    30: { theme: "Bangun Ruang", words: ["KUBUS", "BALOK", "PRISMA", "LIMAS", "KERUCUT", "TABUNG", "BOLA", "DIAGONAL", "APOTEMA", "RUSUK", "SISI", "TITIK", "SUDUT", "RADIUS", "DIAMETER"] },
    31: { theme: "Komunikasi", words: ["TELEPON", "RADIO", "TELEVISI", "SATELIT", "SINYAL", "ANTENA", "REDAKSI", "BERITA", "MEDIA", "IKLAN", "KURIR", "PONSEL", "DARING", "JARINGAN", "PEMANCAR"] },
    32: { theme: "Energi Terbarukan", words: ["SOLAR", "ANGIN", "BIOMASSA", "GEOTERMAL", "HIDRO", "NUKLEAR", "LISTRIK", "TURBIN", "PANEL", "BATERAI", "FOSIL", "EMISI", "REAKTOR", "DINAMO", "GENERATOR"] },
    33: { theme: "Psikologi Dasar", words: ["MEMORI", "EMOSI", "TRAUMA", "LOGIKA", "MENTAL", "PERSEPSI", "ATENSI", "FOKUS", "STRES", "BAHAGIA", "CERDAS", "KARAKTER", "BAKAT", "MINAT", "EGO"] },
    34: { theme: "Transportasi", words: ["PESAWAT", "KAPAL", "KERETA", "MOBIL", "MOTOR", "SEPEDA", "TERMINAL", "STASIUN", "BANDARA", "PELABUHAN", "NAVIGASI", "LOGISTIK", "KENDARAAN", "REL", "ASPAL"] },
    35: { theme: "Mitologi Nusantara", words: ["NYIRORO", "GARUDA", "BARONG", "KUNTILANAK", "GENDERUWO", "LEYAK", "NYIROPEL", "BUTOJO", "NAGA", "CIUNG", "KANCIL", "SANGKURIANG", "MALIN", "KUNDANG", "RORO"] },
    36: { theme: "Hukum & Politik", words: ["UNDANG", "PASAL", "HAKIM", "JAKSA", "POLISI", "SANKSI", "PIDANA", "PERDATA", "DEMOKRASI", "PEMILU", "PARTAI", "MENTERI", "PRESIDEN", "HUKUM", "ADIL"] },
    37: { theme: "Bencana Kosmik", words: ["METEORID", "ASTEROID", "RADIASI", "FALOUT", "GRAVITASI", "PULSAR", "BLACKHOLE", "STELAR", "MAGNITUDO", "ENERGI", "SINAR", "GAMMA", "VAKUM", "SINGULAR", "BINTANG"] },
    38: { theme: "Industri Kreatif", words: ["DESAIN", "FILM", "ANIMASI", "FASHION", "KRAF", "GAME", "APLIKASI", "KONTEN", "YOUTUBE", "PENULIS", "EDITOR", "KAMERAMAN", "STUDIO", "KARYA", "PRODUK"] },
    39: { theme: "Logika & Filsafat", words: ["ETIKA", "MORAL", "AKAL", "KRITIS", "IDEOLOGI", "KONSEP", "PARADIGMA", "AKSIOMA", "EMPIRIS", "RASIONAL", "ABSTRAK", "DOGMA", "EPISTIM", "ONTOLOGI", "LOGIS"] },
    40: { theme: "Konklusi Akademi", words: ["WISUDA", "SARJANA", "GELAR", "ILMU", "SUKSES", "MASA", "DEPAN", "GURU", "MURID", "BELAJAR", "PINTAR", "IJAZAH", "SEKOLAH", "KAMPUS", "CITA"] }
};

const GRID_SIZE = 15;
let currentLevel = 1, unlockedLevel = 1, wordsToFind = [], foundWords = [];
let gridMatrix = [], foundCellsCoords = new Set(), isSelecting = false, startCell = null, selectedCells = [];
let audioCtx = null, isAudioOn = true, zenOsc1 = null, zenOsc2 = null, zenGain = null;

function initAudio() { if (!audioCtx) { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); startZenAmbient(); } }
function startZenAmbient() {
    if (!isAudioOn || zenOsc1) return;
    zenOsc1 = audioCtx.createOscillator(); zenOsc2 = audioCtx.createOscillator(); zenGain = audioCtx.createGain();
    zenOsc1.type = 'sine'; zenOsc1.frequency.setValueAtTime(108, audioCtx.currentTime);
    zenOsc2.type = 'sine'; zenOsc2.frequency.setValueAtTime(108.5, audioCtx.currentTime);
    zenGain.gain.setValueAtTime(0.02, audioCtx.currentTime);
    zenOsc1.connect(zenGain); zenOsc2.connect(zenGain); zenGain.connect(audioCtx.destination);
    zenOsc1.start(); zenOsc2.start();
}
function toggleAudio() {
    initAudio(); isAudioOn = !isAudioOn;
    const btn = document.getElementById("audio-toggle");
    if (isAudioOn) { btn.innerText = "🔊 AUDIO ON"; if (audioCtx.state === 'suspended') audioCtx.resume(); startZenAmbient(); }
    else { btn.innerText = "🔇 AUDIO OFF"; if (zenOsc1) { zenOsc1.stop(); zenOsc1 = null; } if (zenOsc2) { zenOsc2.stop(); zenOsc2 = null; } }
}
function playZenSound(type, step = 0) {
    if (!isAudioOn) return; initAudio();
    const osc = audioCtx.createOscillator(); const g = audioCtx.createGain(); osc.type = 'sine';
    if (type === 'select') { osc.frequency.setValueAtTime(300 + (step * 30), audioCtx.currentTime); g.gain.setValueAtTime(0.05, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.1); }
    else if (type === 'success') {
        const notes = [523, 659, 783, 1046];
        notes.forEach((f, i) => {
            const o = audioCtx.createOscillator(); const gn = audioCtx.createGain();
            o.type = 'sine'; o.frequency.setValueAtTime(f, audioCtx.currentTime + (i * 0.08));
            gn.gain.setValueAtTime(0.06, audioCtx.currentTime + (i * 0.08)); gn.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (i * 0.08) + 0.5);
            o.connect(gn); gn.connect(audioCtx.destination); o.start(audioCtx.currentTime + (i * 0.08)); o.stop(audioCtx.currentTime + (i * 0.08) + 0.5);
        });
        return;
    }
    osc.connect(g); g.connect(audioCtx.destination); osc.start(); osc.stop(audioCtx.currentTime + 0.2);
}

document.addEventListener("DOMContentLoaded", () => {
    unlockedLevel = parseInt(localStorage.getItem("shiroUnlocked_40")) || 1;
    renderLevelGrid();
    window.addEventListener("mouseup", endSelection);
});

function showScreen(id) {
    initAudio();
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
    if(id === 'level-menu') renderLevelGrid();
}

function renderLevelGrid() {
    const container = document.getElementById("level-grid");
    container.innerHTML = '';
    for (let i = 1; i <= 40; i++) {
        const item = document.createElement("div");
        const isUnlocked = i <= unlockedLevel;
        item.className = `level-item ${isUnlocked ? 'unlocked' : 'locked'}`;
        item.innerHTML = `<span>${i}</span>`;
        if (isUnlocked) item.onclick = () => startGame(i);
        container.appendChild(item);
    }
}

function startGame(level) {
    currentLevel = level; wordsToFind = [...levelData[level].words];
    foundWords = []; foundCellsCoords.clear();
    document.getElementById("current-level").innerText = level;
    document.getElementById("game-theme").innerText = "MODUL: " + levelData[level].theme.toUpperCase();
    document.getElementById("next-btn").classList.add("hidden");
    showScreen('game-play');
    generateMatrixAndRender();
}

function generateMatrixAndRender() {
    gridMatrix = Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(''));
    const dirs = [[0,1],[1,0],[1,1],[1,-1],[0,-1],[-1,0],[-1,1],[-1,-1]];
    wordsToFind.forEach(word => {
        let placed = false;
        for(let i=0; i<300 && !placed; i++) {
            let d = dirs[Math.floor(Math.random()*dirs.length)], r = Math.floor(Math.random()*GRID_SIZE), c = Math.floor(Math.random()*GRID_SIZE);
            if (canPlace(word, r, c, d)) {
                for(let j=0; j<word.length; j++) gridMatrix[r + d[0]*j][c + d[1]*j] = word[j];
                placed = true;
            }
        }
    });
    const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for(let r=0; r<GRID_SIZE; r++) for(let c=0; c<GRID_SIZE; c++) if(!gridMatrix[r][c]) gridMatrix[r][c] = alpha[Math.floor(Math.random()*26)];
    renderGrid(); renderWordList();
}

function canPlace(w, r, c, d) {
    for(let i=0; i<w.length; i++) {
        let nr = r+d[0]*i, nc = c+d[1]*i;
        if (nr<0 || nr>=GRID_SIZE || nc<0 || nc>=GRID_SIZE || (gridMatrix[nr][nc] && gridMatrix[nr][nc]!==w[i])) return false;
    }
    return true;
}

function renderGrid() {
    const container = document.getElementById("word-grid"); container.innerHTML = '';
    for(let r=0; r<GRID_SIZE; r++) {
        for(let c=0; c<GRID_SIZE; c++) {
            const cell = document.createElement("div");
            cell.className = "grid-cell"; cell.innerText = gridMatrix[r][c];
            cell.dataset.row = r; cell.dataset.col = c;
            cell.addEventListener("mousedown", startSelection);
            cell.addEventListener("mouseenter", updateSelection);
            container.appendChild(cell);
        }
    }
}

function renderWordList() {
    const list = document.getElementById("word-list");
    list.innerHTML = wordsToFind.map(w => `<li id="word-${w}">${w}</li>`).join('');
}

function startSelection(e) {
    isSelecting = true; startCell = e.target; selectedCells = [startCell];
    startCell.classList.add("selecting"); playZenSound('select', 0);
}

function updateSelection(e) {
    if(!isSelecting) return;
    document.querySelectorAll(".grid-cell").forEach(c => !c.classList.contains("found") && c.classList.remove("selecting"));
    let r1 = parseInt(startCell.dataset.row), c1 = parseInt(startCell.dataset.col);
    let r2 = parseInt(e.target.dataset.row), c2 = parseInt(e.target.dataset.col);
    let dr = r2-r1, dc = c2-c1;
    if (dr===0 || dc===0 || Math.abs(dr)===Math.abs(dc)) {
        let sr = dr===0?0:dr/Math.abs(dr), sc = dc===0?0:dc/Math.abs(dc);
        let steps = Math.max(Math.abs(dr), Math.abs(dc));
        selectedCells = [];
        for(let i=0; i<=steps; i++) {
            let cell = document.querySelector(`[data-row='${r1+sr*i}'][data-col='${c1+sc*i}']`);
            if (cell) { cell.classList.add("selecting"); selectedCells.push(cell); }
        }
        playZenSound('select', steps);
    }
}

function endSelection() {
    if(!isSelecting) return; isSelecting = false;
    let word = selectedCells.map(c => c.innerText).join('');
    let rev = word.split('').reverse().join('');
    let found = wordsToFind.includes(word) ? word : (wordsToFind.includes(rev) ? rev : null);
    if(found && !foundWords.includes(found)) {
        foundWords.push(found);
        selectedCells.forEach(c => { c.classList.add("found"); foundCellsCoords.add(`${c.dataset.row}-${c.dataset.col}-${c.innerText}`); });
        document.getElementById(`word-${found}`).classList.add("found");
        playZenSound('success');
        if(foundWords.length === wordsToFind.length) {
            unlockedLevel = Math.max(unlockedLevel, currentLevel + 1);
            localStorage.setItem("shiroUnlocked_40", unlockedLevel);
            document.getElementById("next-btn").classList.remove("hidden");
        }
    }
    document.querySelectorAll(".grid-cell").forEach(c => c.classList.remove("selecting"));
}

function reshuffleGrid() {
    generateMatrixAndRender();
    foundCellsCoords.forEach(coord => {
        let [r, c, val] = coord.split('-');
        let cell = document.querySelector(`[data-row='${r}'][data-col='${c}']`);
        if (cell) { cell.innerText = val; cell.classList.add("found"); }
    });
    foundWords.forEach(w => {
        let el = document.getElementById(`word-${w}`);
        if (el) el.classList.add("found");
    });
}

function nextLevel() { if(currentLevel < 40) startGame(currentLevel + 1); }