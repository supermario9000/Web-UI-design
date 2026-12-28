// ===== Turinys (pagal On Respiration; puslapiai = spausdinto Loeb leidimo) =====

// Paveikslėliai: assets/antika_<pavadinimas>.png, arba pilnas failo vardas (pvz. 'eserys.png')
const asset = (name) => name.endsWith('.png') ? `assets/${name}` : `assets/antika_${name}.png`;

// Žmogaus sluoksniai. cls = CSS efektas (žr. style.css)
const BASE = [{ f: 'kunas' }, { f: 'kuno_vidus', cls: 'cavity' }];
const REWARDS = {               // piešimo tvarka: plaučiai po širdimi
    lungs: { f: 'plauciai' },
    heart: { f: 'sirdis' },
    mouth: { f: 'burna' },
    fire:  null,                // ne atskiras piešinys: širdis ima švytėti (.glow)
};

const ROUNDS = [
    {
        id: 'pig', img: 'parsiukas', emoji: '🐖', name: 'Kiaulė', title: 'Širdis',
        intro: 'Kraujingas gyvūnas. Išsiaiškinkime, iš kur kyla jo gyvybė.',
        organs: [
            { name: 'Širdis', fact: 'Visos venos prasideda širdyje: jos neina per ją, o iš jos išauga. Tai matyti skrodžiant.', ref: 'p. 451' },
            { name: 'Kraujas', fact: 'Kraujas – tai maistas, iš kurio auga kūno dalys.', ref: 'p. 451' },
            { name: 'Skrandis', fact: 'Jis priima maistą. Gyvybės šaltinis yra per vidurį – tarp vietos, kuri priima maistą, ir tos, kuri šalina atliekas.', ref: 'p. 449' },
        ],
        question: 'Visos kiaulės venos išauga iš vieno organo. Ką dedame į mūsų žmogaus centrą?',
        answers: [
            { text: 'Plaučius', type: 'mutation', add: [{ f: 'plauciai', cls: 'balloon' }], msg: 'Žmogus išsipūtė kaip balionas. Plaučiai vėsina, o ne valdo.' },
            { text: 'Širdį', correct: true, msg: 'Kraujingų gyvūnų širdis – venų šaltinis ir maitinančiosios sielos buveinė, įžiebta prigimtinės ugnies.', ref: 'pp. 449–451' },
            { text: 'Skrandį', type: 'mutation', add: [{ f: 'skrandis' }], msg: 'Venos išdygo iš pilvo, ir žmogus suvirškino pats save. Skrandis tik priima maistą – gyvybė glūdi viduryje.' },
        ],
        reward: 'heart',
    },
    {
        id: 'fish', img: 'eserys.png', flip: true, emoji: '🐟', name: 'Žuvis', title: 'Žiaunos ar plaučiai?',
        intro: 'Kraujingas gyvūnas, gyvenantis vandenyje. Turi širdį, bet neturi plaučių.',
        organs: [
            { name: 'Žiaunos', fact: 'Žuvys vėsinasi įleisdamos vandenį pro žiaunas.', ref: 'p. 457' },
            { name: 'Širdis', fact: 'Iš žuvies širdies vamzdeliai eina į kiekvieną žiauną, todėl vėsinimas pasiekia širdį.', ref: 'pp. 469–471' },
        ],
        question: 'Širdies ugnį reikia vėsinti. Ką duodame žmogui – žiaunas, plaučius ar dėl visa ko abu?',
        answers: [
            { text: 'Žiaunas', type: 'death', add: [{ f: 'ziaunos' }, { f: 'mires' }], msg: 'Žmogus užduso ant stalo. Kvėpuojantys gyvūnai dūsta vandenyje, o žuvys – ore.', ref: 'p. 475' },
            { text: 'Plaučius', correct: true, msg: 'Gyvūnams, turintiems daug šilumos ir kraujo, reikia oro: jis retas, todėl greitai pasiekia ir atvėsina visus plaučius.', ref: 'pp. 467–469' },
            { text: 'Abu, dėl visa ko', type: 'mutation', add: [{ f: 'plauciai', cls: 'strike' }, { f: 'ziaunos', cls: 'strike' }], msg: 'Žiaunos ir plaučiai kartu – ir abu organai sustreikavo. Nė vienas gyvūnas neturi abiejų: užtenka vieno vėsinimo būdo, nes „nature does nothing in vain“.', ref: 'p. 457' },
        ],
        reward: 'lungs',
    },
    {
        id: 'dolphin', img: 'delfinas', emoji: '🐬', name: 'Delfinas', title: 'Purkštuko mįslė',
        intro: 'Gyvena vandenyje, bet… knarkia?',
        organs: [
            { name: 'Plaučiai', fact: 'Delfinai turi plaučius. Jie miega iškišę snukį virš vandens – ir knarkia.', ref: 'p. 461' },
            { name: 'Purkštukas', fact: 'Yra prieš smegenis ir nesusijęs nė su viena kraujinga kūno dalimi.', ref: 'p. 461' },
            { name: 'Tinklai', fact: 'Įkliuvę į tinklą, delfinai greitai uždūsta, nes negali kvėpuoti.', ref: 'p. 461' },
        ],
        question: 'Delfinai įsiurbia vandenį ir jį išpurškia. Ar tai vėsinimui? Ko reikia žmogui?',
        answers: [
            { text: 'Taip! Įtaisom žmogui purkštuką vėsinimui', type: 'mutation', add: [{ f: 'skyle_galvoje' }], msg: 'Fontanas kaktoje – ir jokio vėsinimo. Purkštukas tik išmeta vandenį, prarytą kartu su maistu.', ref: 'p. 461' },
            { text: 'Ne. Vanduo patenka su maistu, o vėsina kvėpuojamas oras', correct: true, msg: 'Burna tarnauja dviem tikslams: maistui kramtyti ir kvėpuoti.', ref: 'pp. 457–461' },
            { text: 'Tegul žmogus gyvena jūroje', type: 'death', add: [{ f: 'mires' }, { f: 'po_vandeniu', cls: 'water' }], msg: 'Žmogus nuskendo. Kiekvienas kūnas geriausiai išsilaiko jo prigimtį atitinkančioje vietoje – o žmogus ne iš vandens padarytas.', ref: 'pp. 465–467' },
        ],
        reward: 'mouth',
    },
    {
        id: 'tortoise', img: 'turtle_flip_anim_1.png', emoji: '🐢', name: 'Vėžlys', title: 'Gyvenimas be širdies?',
        intro: 'Aristotelis apie jį pasakoja kai ką šiurpaus.',
        organs: [
            { name: 'Širdis', fact: 'Išėmus širdį, vėžliai dar kurį laiką vaikšto.', ref: 'p. 473' },
            { name: 'Plaučiai', fact: 'Akyti, su mažai kraujo, todėl vėžliams reikia mažiau kvėpuoti.', ref: 'pp. 453–457' },
        ],
        question: 'Vėžlys gali vaikščioti be širdies. O mūsų žmogus?',
        answers: [
            { text: 'Taip. Išimkim širdį – bus daugiau vietos', type: 'death', hide: ['heart'], add: [{ f: 'mires' }], msg: 'Žmogus žengė tris žingsnius ir sukniubo. Taip gali tik „žemos sandaros“ gyvūnai, artimi vabzdžiams.', ref: 'p. 473' },
            { text: 'Ne. Žmogaus širdis – vienintelis gyvybės šaltinis', correct: true, msg: 'Vėžliai turi daug potencialių gyvybės šaltinių. Tobuli gyvūnai – tik vieną, širdyje. Širdyje įsižiebė gyvybinė ugnis!', ref: 'p. 473' },
            { text: 'Tik jei užsidės kiautą', type: 'mutation', add: [{ f: 'kiautas' }, { f: 'mires' }], msg: 'Žmogus gavo kiautą – ir vis tiek negyvas. Esmė ne kiaute.' },
        ],
        reward: 'fire',
    },
];

// Dumplių etapai teisinga tvarka (p. 479)
const STEPS = [
    'Širdies šiluma didėja ir plečiasi.',
    'Krūtinė kyla – kaip kalvės dumplės.',
    'Įplūsta šaltas oras ir užgesina ugnies perteklių.',
    'Šiluma mažėja, krūtinė nusileidžia, šiltas oras išeina.',
];
const AIR_STEP = 2;

// ===== Būsena =====
const state = { done: new Set(), human: new Set(), deaths: 0 };
const have = new Set();         // asset failai, kurie tikrai egzistuoja

// ===== Pagalbinės =====
const $ = (id) => document.getElementById(id);

function show(id) {
    document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('active', s.id === id));
    window.scrollTo(0, 0);
    if (id === 'table') renderTable();
    if (id === 'patient') renderPatient();
}

function renderPatient() {
    $('patient-human').innerHTML = human({ dress: true });
    $('patient-text').textContent = 'Štai mūsų žmogus. Atrodo sveikas, bet jo vidus dar tuščias. Kad pamatytume, kas viduje, jį reikia nurengti.';
    $('undress').textContent = 'Nurengti';
    $('undress').disabled = false;
}

// 1 paspaudimas: rūbas nuslysta („Nurengti“). 2 paspaudimas: atsiveria vidus („Skrosti“) ir – prie stalo
function undress() {
    const body = $('patient-human').firstElementChild;
    const btn = $('undress');
    if (!body || btn.disabled) return;
    btn.disabled = true;
    if (!body.classList.contains('undressed')) {
        body.classList.add('undressed');
        setTimeout(() => {
            $('patient-text').textContent = 'Nurengtas. Dabar pažiūrėkime, kas viduje.';
            btn.textContent = 'Skrosti';
            btn.disabled = false;
        }, 700);
    } else {
        body.classList.add('opened');
        setTimeout(() => show('table'), 900);
    }
}

// Patikrina, kurie paveikslėliai egzistuoja (atsakymai be piešinių nerodomi)
function preload() {
    const names = new Set(['kunas', 'kuno_vidus', 'sirdis', 'plauciai', 'burna', 'mires', 'suledejes', 'deganti_sirdis', 'rubas']);
    ROUNDS.forEach((r) => r.answers.forEach((a) => (a.add || []).forEach((l) => names.add(l.f))));
    return Promise.all([...names].map((n) => new Promise((done) => {
        const img = new Image();
        img.onload = () => { have.add(n); done(); };
        img.onerror = done;
        img.src = asset(n);
    })));
}

// Atsakymas rodomas, jei jis teisingas arba visi jo piešiniai egzistuoja
const available = (a) => a.correct || (a.add || []).every((l) => have.has(l.f));

// Gyvūno / Aristotelio piešinys su emoji, kol piešinio dar nėra
function art(name, emoji, cls = '') {
    return `<div class="art ${cls}" data-emoji="${emoji}"><img src="${asset(name)}" alt="" onerror="artFail(this)"></div>`;
}

function artFail(img) {
    const span = document.createElement('span');
    span.className = 'emo';
    span.textContent = img.parentNode.dataset.emoji;
    img.replaceWith(span);
}

function layerImg(l, isNew = false) {
    return `<img class="layer ${l.cls || ''} ${isNew ? 'new' : ''}" src="${asset(l.f)}" alt="">`;
}

// Žmogus: kūnas + surinkti organai + papildomi sluoksniai (mutacija ar nauja dalis).
// dress: apsirengęs (rūbas, vidaus nesimato)
function human({ add = [], hide = [], fresh = null, cls = '', dress = false } = {}) {
    const layers = BASE.map((l) => layerImg(l));
    for (const key of Object.keys(REWARDS)) {
        if (dress || !state.human.has(key) || hide.includes(key) || !REWARDS[key]) continue;
        const glow = key === 'heart' && state.human.has('fire') && !hide.includes('fire');
        layers.push(layerImg({ ...REWARDS[key], cls: glow ? 'glow' : '' }, key === fresh));
    }
    add.forEach((l) => layers.push(layerImg(l, true)));
    if (dress) layers.push(layerImg({ f: 'rubas', cls: 'robe' }));
    return `<div class="human ${dress ? 'dressed' : ''} ${cls}">${layers.join('')}</div>`;
}

function speech(msg, ref) {
    return `<div class="speech">${art('aristotelis', '🧔‍♂️')}` +
        `<div class="bubble">${msg}${ref ? `<span class="ref">On Respiration, ${ref}</span>` : ''}</div></div>`;
}

function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// ===== Ekranai =====
function renderTable() {
    $('cards').innerHTML = ROUNDS.map((r, i) =>
        `<button class="card ${state.done.has(r.id) ? 'done' : ''}" onclick="startRound(${i})">` +
        `${art(r.img, r.emoji, r.flip ? 'flip' : '')}<strong>${r.name}</strong><div class="small">${r.title}</div></button>`
    ).join('');
    $('table-human').innerHTML = human({ cls: 'small' });
    const left = ROUNDS.length - state.done.size;
    $('table-status').textContent = left ? `Pacientui dar trūksta dalių: ${left}` : 'Pacientas sukomplektuotas… bet nekvėpuoja.';
    $('to-final').disabled = left > 0;
}

function startRound(i) {
    const r = ROUNDS[i];
    const answers = shuffle(r.answers.map((a, j) => ({ ...a, j })).filter(available));
    $('round').innerHTML = `
        <h2>${r.name}: ${r.title}</h2>
        <p class="sub">${r.intro}</p>
        ${art(r.img, r.emoji, `specimen ${r.flip ? 'flip' : ''}`)}
        <p class="small">Apžiūrėk vidų:</p>
        <div class="organs">${r.organs.map((o, k) =>
            `<button class="chip" onclick="examine(${i}, ${k}, this)">${o.name}</button>`).join('')}</div>
        <div class="fact" id="fact"><span class="small">Paliesk organą, kad jį ištirtum.</span></div>
        <p class="question">🏛️ ${r.question}</p>
        ${answers.map((a) => `<button class="btn" onclick="answer(${i}, ${a.j})">${a.text}</button>`).join('')}
        <button class="btn" data-go="table">← Atgal prie stalo</button>`;
    show('round');
}

function examine(i, k, chip) {
    const o = ROUNDS[i].organs[k];
    chip.classList.add('seen');
    $('fact').innerHTML = `${o.fact}<span class="ref">On Respiration, ${o.ref}</span>`;
}

function answer(i, j) {
    const r = ROUNDS[i];
    const a = r.answers[j];
    if (a.correct) {
        state.done.add(r.id);
        state.human.add(r.reward);
        verdict({ good: true, title: '✅ Teisingai!', fresh: r.reward, msg: a.msg, ref: a.ref, btn: 'Atgal prie stalo', next: "show('table')" });
    } else {
        state.deaths++;
        const title = a.type === 'death' ? '💀 Pacientas mirė' : '🧬 Pacientas mutavo';
        verdict({ good: false, title, add: a.add, hide: a.hide, cls: a.type, msg: a.msg, ref: a.ref, btn: 'Bandyti dar kartą', next: `startRound(${i})` });
    }
}

function verdict({ good, title, add, hide, fresh, cls = '', msg, ref, btn, next }) {
    $('verdict').innerHTML = `
        <h2 class="verdict-title ${good ? 'good' : 'bad'}">${title}</h2>
        <div class="${good ? '' : 'shake'}">${human({ add, hide, fresh, cls })}</div>
        ${speech(msg, ref)}
        ${good ? '' : `<p class="small">Prarasta žmonių: ${state.deaths}</p>`}
        <button class="btn primary" onclick="${next}">${btn}</button>`;
    show('verdict');
}

let picked = [];

function renderFinal() {
    picked = [];
    const order = shuffle(STEPS.map((_, k) => k));
    $('final').innerHTML = `
        <h2>🫁 Dumplės</h2>
        <p class="sub">Žmogus turi širdį, gyvybinę ugnį, plaučius ir burną. Dabar priversk jį kvėpuoti.</p>
        ${human({ cls: 'small' })}
        <p class="question">Paliesk kvėpavimo etapus teisinga tvarka.</p>
        <div class="steps">${order.map((k) =>
            `<button class="btn step" id="step-${k}" onclick="pickStep(${k})"><span class="num"></span>${STEPS[k]}</button>`).join('')}</div>
        ${speech('Kaip kalvės dumplės: šilumai didėjant, krūtinė kyla ir įplūsta oras.', 'p. 479')}`;
    show('final');
}

function pickStep(k) {
    const btn = $(`step-${k}`);
    if (btn.classList.contains('picked')) return;
    if (k !== picked.length) {
        state.deaths++;
        const frozen = k === AIR_STEP;
        verdict({
            good: false,
            title: frozen ? '🧊 Pacientas sušalo' : '🔥 Pacientas sudegė',
            add: frozen ? [{ f: 'mires' }, { f: 'suledejes', cls: 'full ice' }] : [{ f: 'deganti_sirdis' }, { f: 'mires' }],
            hide: frozen ? [] : ['heart'],
            cls: frozen ? 'frozen' : 'burnt',
            msg: frozen
                ? 'Šaltas oras įplūdo anksčiau, nei pakilo šiluma. Užgesinimas: ugnį sunaikino jos priešybė – šaltis.'
                : 'Šiluma nebuvo laiku atvėsinta. Išblėsimas: ugnis sudegino pati save.',
            ref: frozen ? 'p. 451' : 'pp. 451, 473',
            btn: 'Bandyti dar kartą',
            next: 'renderFinal()',
        });
        return;
    }
    picked.push(k);
    btn.classList.add('picked');
    btn.querySelector('.num').textContent = picked.length + '.';
    if (picked.length === STEPS.length) setTimeout(renderEnd, 600);
}

function renderEnd() {
    const d = state.deaths;
    const rank = d === 0 ? 'Nepriekaištinga. Aristotelis kažką įtaria.'
        : d <= 2 ? 'Garbingas mokinys.'
        : d <= 5 ? 'Dirbtuvėse baigiasi žmonės.'
        : 'Prašom liautis skrodus žmones.';
    $('end').innerHTML = `
        <h2 class="verdict-title good">😮‍💨 Kvėpuoja!</h2>
        ${human({ dress: true, cls: 'breathing' })}
        <blockquote>“This is why life depends upon inhalation and exhalation.”
            <cite>Aristotle, <em>On Respiration</em>, p. 481</cite></blockquote>
        <p>Aristoteliui <strong>širdis</strong> – gyvybės, venų ir gyvybinės šilumos šaltinis.
            <strong>Kraujas</strong> – maistas. <strong>Kvėpavimas</strong> skirtas tai šilumai vėsinti:
            plaučiai – oru, žiaunos – vandeniu, bet niekada abu kartu.</p>
        <p>Žmonių, žuvusių per šį tyrimą:</p>
        <p class="deaths">${d}</p>
        <p class="small">${rank}</p>
        <p><em>Atmink: stebėjimas apie gyvūną ir paaiškinimas, kodėl taip vyksta, – ne tas pats.</em></p>
        <button class="btn primary" onclick="restart()">Skrosti iš naujo</button>`;
    show('end');
}

function restart() {
    state.done.clear();
    state.human.clear();
    state.deaths = 0;
    show('title');
}

// ===== Paleidimas =====
document.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (go) show(go.dataset.go);
});
$('to-final').addEventListener('click', renderFinal);
$('undress').addEventListener('click', undress);
$('title-art').innerHTML = art('aristotelis', '🧔‍♂️', 'hero');
$('start').disabled = true;
const ready = preload().then(() => { $('start').disabled = false; });
