/* =========================================================
MAPA DEL ARCHIVO · script.js
Buscá con Ctrl+F el texto que aparece entre «comillas».

QUÉ BUSCAR SEGÚN LO QUE QUIERAS CAMBIAR
- Título o frase de presentación de un día → «const surprises»
  (van en orden: la 1.ª entrada es el día 1, la 2.ª el día 2, etc.;
  el día 23 es null)
- Contenido de un día → la función de ese día (tabla de abajo)
- Cómo se ve un día → style.css, buscá el mismo número de día
- Cuándo se abre cada día → «CREAR LOS 24 DÍAS» y «PREVIEW_MODE»

DÍA · TIPO (en surprises) · FUNCIÓN · CLASE PRINCIPAL EN CSS
 1 · letter      · showLetter       · .letter-page / .letter-content
 2 · song        · showSong         · .song-card
 3 · quiz        · showQuiz         · .quiz-*
 4 · voucher     · showVoucher      · .voucher-card
 5 · physical    · showPhysical     · .physical-card
 6 · reveal      · showReveal       · .reveal-list (sin estilos)
 7 · adventure   · showAdventure    · .adventure-area
 8 · mission     · showMission      · .mission-card
 9 · gallery     · showGallery      · .mural-*  (fotos y textos: «muralPieces»)
10 · outfit      · showOutfit       · .outfit-gift (sin estilos)
11 · playlist    · showPlaylist     · .playlist-*  (canciones: «soundtrack»)
12 · invitation  · showInvitation   · .invitation-card
13 · spa         · showSpa          · .spa-gift
14 · envelopes   · showEnvelopes    · .envelopes-gift
15 · physical15  · showPhysical15   · .physical-card
16 · video       · showVideo        · .video-gift
17 · capsule     · showCapsule      · .capsule-*  (preguntas: «capsuleSections»)
18 · breakfast   · showBreakfast    · .breakfast-*
19 · sodre       · showSodre        · .voucher-card .voucher-theatre
20 · plans2027   · showPlans2027    · .plans-*  (planes: «plans2027»)
21 · dinner      · showDinner       · .dinner-gift
22 · truce       · showTruce        · .voucher-card .voucher-truce
23 · (sin definir)
24 · final       · showFinal        · .final-gift (sin estilos)

ORDEN DE LAS SECCIONES DEL ARCHIVO
CONFIGURACIÓN (PREVIEW_MODE) → ELEMENTOS → REGALOS (surprises)
→ ABRIR CALENDARIO → FUNCIONES PARA CREAR ELEMENTOS
→ DÍAS BLOQUEADOS → DÍAS 1 a 22 y 24 (una función por día)
→ MOSTRAR CONTENIDO SEGÚN EL REGALO (showGift)
→ FECHA ACTUAL EN URUGUAY → ABRIR REGALO (openGift)
→ CREAR LOS 24 DÍAS → VOLVER AL CALENDARIO
========================================================= */


/* =========================================
CONFIGURACIÓN
========================================= */

const PREVIEW_MODE = false;


/* =========================================
ELEMENTOS
========================================= */

const enterButton = document.getElementById("enterButton");
const cover = document.getElementById("cover");
const calendar = document.getElementById("calendar");
const daysGrid = document.getElementById("daysGrid");

const giftScreen = document.getElementById("giftScreen");
const backButton = document.getElementById("backButton");

const giftPage = document.getElementById("giftPage");
const surpriseNumber = document.getElementById("surpriseNumber");
const surpriseTitle = document.getElementById("surpriseTitle");
const surpriseText = document.getElementById("surpriseText");
const surpriseContent = document.getElementById("surpriseContent");


/* =========================================
REGALOS
========================================= */

const surprises = [
{
title: "La bienvenida",
type: "letter",
text: "Hola mi amor, bienvenido a diciembre. Durante los próximos 24 días vas a encontrar algunas sorpresas preparadas especialmente para vos."
},
{
title: "Una canción que me recuerda a vos",
type: "song",
text: "Hay canciones que quedan asociadas a un recuerdo, y esta es una de ellas."
},
{
title: "¿Cuánto me conocés?",
type: "quiz",
text: "Llegó el momento de comprobar que tanto me prestás atención."
},
{
title: "Una salida al cine",
type: "voucher",
text: "Este vale es por una salida al cine juntos. Vos elegís la película y yo invito."
},
{
title: "Un regalo para todos los días",
type: "physical",
text: "Un regalo para que uses en tu día a día. Espero que te guste."
},
{
title: "Cosas que hacés sin darte cuenta",
type: "reveal",
text: "Hay un montón de cosas tuyas que me encantan. Hoy te cuento algunas."
},
{
title: "Elegí tu aventura",
type: "adventure",
text: "Esta vez vos decidís."
},
{
title: "Una misión para diciembre",
type: "mission",
text: "Hoy tenés una misión. No es difícil, pero quiero que la cumplas."
},
{
title: "El museo de nosotros",
type: "gallery",
text: "Una pequeña colección de recuerdos, lugares y momentos nuestros."
},
{
title: "Algo para estrenar",
type: "outfit",
text: "Bueno, este es tu segundo regalo físico de diciembre. Vas a tener que pedirmelo a mi..."
},
{
title: "La banda sonora de nosotros",
type: "playlist",
text: "Algunas canciones que me hacen acordar a distintos momentos nuestros."
},
{
title: "Una merienda especial",
type: "invitation",
text: "Esta vez te invito yo. Te espero para compartir una merienda especial."
},
{
title: "Hoy te cuido yo",
type: "spa",
text: "Por un día, la única tarea que tenés es relajarte y disfrutar."
},
{
title: "Abrí cuando…",
type: "envelopes",
text: "Preparé algo para distintos momentos."
},
{
title: "Un regalo especial",
type: "physical15",
text: "Elegí algo para vos y tengo muchas ganas de que lo descubras."
},
{
title: "Un recuerdo en movimiento",
type: "video",
text: "Hay momentos que me gustaría poder guardar para siempre. Este es uno de ellos."
},
{
title: "Cápsula del tiempo",
type: "capsule",
text: "A little time for us."
},
{
title: "Un desayuno para vos",
type: "breakfast",
text: "[Escribir acá una frase de presentación]"
},
{
title: "Una noche especial",
type: "sodre",
text: "Vale por una salida al Sodre o al Teatro Solís."
},
{
title: "Diez cosas que todavía nos quedan por vivir",
type: "plans2027",
text: "[Escribir acá una frase de presentación]"
},
{
title: "Una cena para nosotros",
type: "dinner",
text: "Esta noche está organizada para nosotros dos. Yo me encargo de preparar todo."
},
{
title: "Vale por una tregua",
type: "truce",
text: "Si alguna vez me enojo contigo porque hiciste algo mal o te boludeaste, podés usar este vale."
},
null,
{
title: "La última sorpresa",
type: "final",
text: "Llegamos al final de diciembre. Pero quería dejarte algo más antes de terminar."
}
];


/* =========================================
ABRIR CALENDARIO
========================================= */

enterButton.addEventListener("click", () => {
cover.classList.add("leaving");

setTimeout(() => {
cover.classList.add("hidden");
cover.classList.remove("leaving");
calendar.classList.remove("hidden");
}, 800);
});


/* =========================================
FUNCIONES PARA CREAR ELEMENTOS
========================================= */

function createElement(tag, className, text = "") {
const element = document.createElement(tag);

if (className) {
element.className = className;
}

if (text) {
element.textContent = text;
}

return element;
}

function createButton(text, className, action) {
const button = createElement("button", className, text);
button.addEventListener("click", action);
return button;
}


/* =========================================
DÍAS BLOQUEADOS: MOVIMIENTO Y MENSAJE
========================================= */

(function () {
const lockedSelector = [
".day.locked",
".calendar-day.locked",
".day-card.locked",
'[data-locked="true"]'
].join(", ");

let toastTimeout;

function showLockedMessage(day) {
// Evitar que se repita la animación mientras está activa
if (day.classList.contains("locked-shake")) return;

day.classList.remove("locked-shake");

// Reiniciar la animación
void day.offsetWidth;

day.classList.add("locked-shake");

setTimeout(() => {
day.classList.remove("locked-shake");
}, 500);

// Crear el mensaje si todavía no existe
let toast = document.getElementById("lockedMessage");

if (!toast) {
toast = document.createElement("div");
toast.id = "lockedMessage";
toast.className = "locked-message";
toast.textContent =
"¡Ups! Esta sorpresa se abre cuando llegue su día.";

document.body.appendChild(toast);
}

toast.classList.add("show");

clearTimeout(toastTimeout);

toastTimeout = setTimeout(() => {
toast.classList.remove("show");
}, 2400);
}

// Computadora: al pasar el mouse por un día bloqueado
document.addEventListener("pointerover", (event) => {
const day = event.target.closest(lockedSelector);

if (!day) return;
if (day.contains(event.relatedTarget)) return;

showLockedMessage(day);
});

// Celular y computadora: al tocar o hacer clic
document.addEventListener("click", (event) => {
const day = event.target.closest(lockedSelector);

if (!day) return;

event.preventDefault();
event.stopPropagation();

showLockedMessage(day);
}, true);
})();


/* =========================================
DÍA 1: CARTA
========================================= */

function showLetter() {
const letter = createElement("div", "letter-content");

letter.innerHTML = `
<p>
No quería solamente regalarte 1 cosa.
Quería preparar algo que pudiéras ir descubriendo,
un poquito cada día.
</p>

<p>
Hay regalos que espero que te gusten y hay algunas cosas para divertirse...
</p>

<p>
Así que, por los próximos días, te toca descubrir
qué esconde diciembre.
</p>

<p class="letter-signature">Con mucho amor, Marti.</p>
`;

surpriseContent.appendChild(letter);
}


/* =========================================
DÍA 2: CANCIÓN
========================================= */

function showSong() {
const card = createElement("div", "song-card");

card.innerHTML = `
<div class="song-cover">
<img src="portadas/i wanna be yours.png" alt="Portada de I Wanna Be Yours">
</div>

<p class="song-label">A SONG FOR YOU</p>

<h2>I Wanna Be Yours</h2>
<p class="song-artist">Arctic Monkeys</p>

<a
class="music-button"
href="https://open.spotify.com/search/I%20Wanna%20Be%20Yours%20Arctic%20Monkeys"
target="_blank"
rel="noopener noreferrer"
>
Escuchar canción ↗
</a>

<div class="song-memory">
<p>
Fue una canción que pusiste
en tus notas de Instagram y no te imaginás
lo que me emocioné cuando la vi.
</p>

<p>
Obviamente, se la mandé a todas mis amigas.
Me acuerdo de ese momento y me sigue pareciendo
increíble que justo hayas pensado en poner la parte del café 
como para que me de cuenta que era para mi :)
</p>
</div>
`;

surpriseContent.appendChild(card);
}


/* =========================================
DÍA 3: CUESTIONARIO
========================================= */

const quizQuestions = [
{
question: "¿Cuál es una de mis bandas favoritas?",
options: ["Oasis", "Coldplay", "The Killers"],
correct: 0,
correctMessage: "Cómo me conoces!",
incorrectMessage: "¿Cómo no vas a saber que era Oasis?"
},
{
question: "¿Qué país me gustaría conocer?",
options: ["Italia", "Inglaterra", "Grecia"],
correct: 1,
correctMessage: "Si! Algun día tenemos que ir",
incorrectMessage: "Noo, el lugar que quiero conocer es donde nacieron los cantantes de oasis, Inglaterra!" 
},
{
question: "¿Qué es algo que más valore en vos cuando te conocí?",
options: ["Lo lindo que sos", "Tu inteligencia", "Tu sentido del humor"],
correct: 1,
correctMessage: "Exacto! Me llamo la atención tu inteligencia y la forma en la que te expresabas",
incorrectMessage: "Lo primero que me di cuenta, es de que eras un chico muy maduro e inteligente y eso fue algo que me enamoró"
},
{
question: "¿Qué comida me hace acordar a nosotros?",
options: ["Lemon pie", "Brownies", "Cookies"],
correct: 0,
correctMessage: "Obvio! Nuestro postre favorito",
incorrectMessage: "Casi!, obvio es el Lemon Pie" 
},
{
question: "¿Qué lugar me gusta más en Montevideo?",
options: ["Punta Carretas", "Carrasco", "Ciudad Vieja"],
correct: 2,
correctMessage: "Me hace recordar a nosotros",
incorrectMessage: "Es un lugar muy lindo, pero nada se compara a Ciudad Vieja!"
},
{
question: "¿Qué tipo de películas ODIO?",
options: ["Comedias románticas", "Terror", "Misterio"],
correct: 1,
correctMessage: "Exactamente, pero solo las banco si las miro contigo",
incorrectMessage: "Me gusta mucho en realidad!, tenemos que mira alguna"
},
{
question: "¿Qué cosa me cuesta más elegir?",
options: [
"Qué ropa ponerme",
"Qué película o serie mirar",
"Qué vamos a almorzar o cenar",
"Todas las anteriores"
],
correct: 3,
correctMessage: "EY, que malo... pero tenés razón, soy muy complicada para elegir cualquier cosa",
incorrectMessage: "SI, pero soy complicada para elegir las otras también"
}
];

const openQuizQuestions = [
"¿Qué suelo hacer cuando estoy muy entusiasmada con algo?",
"¿Qué es lo más gracioso de mí cuando me enojo?",
"¿Qué es algo que siempre termino haciendo aunque diga que no lo voy a hacer?"
];

function showQuiz() {
let questionIndex = 0;
let openQuestionIndex = 0;
let score = 0;
const writtenAnswers = [];

surpriseTitle.textContent = "¿Cuánto me conocés?";
surpriseText.textContent =
"Llegó el momento de comprobar qué tanto me prestás atención.";

function escapeQuizHTML(text) {
return String(text)
.replace(/&/g, "&amp;")
.replace(/</g, "&lt;")
.replace(/>/g, "&gt;")
.replace(/"/g, "&quot;")
.replace(/'/g, "&#039;");
}

function showMultipleChoice() {
if (questionIndex >= quizQuestions.length) {
showOpenQuestion();
return;
}

const question = quizQuestions[questionIndex];

surpriseContent.innerHTML = `
<div class="quiz-question">
<p class="quiz-progress">
Pregunta ${questionIndex + 1} de ${quizQuestions.length}
</p>

<h3>${question.question}</h3>

<div class="quiz-options">
${question.options.map((option, index) => `
<button
type="button"
class="quiz-option"
data-index="${index}">
${option}
</button>
`).join("")}
</div>

<div id="quizFeedback"></div>
</div>
`;

const optionButtons =
surpriseContent.querySelectorAll(".quiz-option");

optionButtons.forEach(button => {
button.addEventListener("click", () => {
const selectedAnswer = Number(button.dataset.index);
const isCorrect = selectedAnswer === question.correct;

if (isCorrect) {
score++;
}

optionButtons.forEach((optionButton, index) => {
optionButton.disabled = true;

if (index === question.correct) {
optionButton.style.backgroundColor = "#354438";
optionButton.style.color = "#f5f0e7";
optionButton.style.borderColor = "#354438";
}

if (index === selectedAnswer && !isCorrect) {
optionButton.style.backgroundColor = "#6b3439";
optionButton.style.color = "#f5f0e7";
optionButton.style.borderColor = "#6b3439";
}
});

const feedbackMessage = isCorrect
? (question.correctMessage || "¡Bien! Esa era la respuesta correcta.")
: (question.incorrectMessage || "Esta vez no era esa. ¡Seguimos!");

const feedbackColor = isCorrect ? "#354438" : "#6b3439";

document.getElementById("quizFeedback").innerHTML = `
<div style="
color: ${feedbackColor};
text-align: center;
margin-top: 20px;
line-height: 1.6;
">
<strong>
${isCorrect ? "¡Correcto!" : "No era esa"}
</strong>
<p>${escapeQuizHTML(feedbackMessage)}</p>
</div>

<button
type="button"
class="quiz-option"
id="nextQuizQuestion">
Siguiente
</button>
`;

document.getElementById("nextQuizQuestion")
.addEventListener("click", () => {
questionIndex++;
showMultipleChoice();
});
});
});
}

function showOpenQuestion() {
if (openQuestionIndex >= openQuizQuestions.length) {
showQuizResults();
return;
}

const question = openQuizQuestions[openQuestionIndex];

surpriseContent.innerHTML = `
<div class="quiz-open">
<p class="quiz-progress">
Preguntas abiertas · ${openQuestionIndex + 1} de ${openQuizQuestions.length}
</p>

<h3>${question}</h3>

<form id="openQuizForm">
<div class="quiz-open-question">
<textarea
id="openAnswer"
placeholder="Escribí tu respuesta..."
rows="4"
required></textarea>
</div>

<button type="submit" class="quiz-option">
${openQuestionIndex === openQuizQuestions.length - 1
? "Terminar cuestionario"
: "Siguiente pregunta"}
</button>
</form>
</div>
`;

document.getElementById("openQuizForm")
.addEventListener("submit", (event) => {
event.preventDefault();

const answer = document.getElementById("openAnswer").value;

writtenAnswers.push({
question: question,
answer: answer
});

openQuestionIndex++;
showOpenQuestion();
});
}

function showQuizResults() {
surpriseContent.innerHTML = `
<div class="quiz-results">
<h3>¡Terminaste!</h3>

<p>
Acertaste ${score} de ${quizQuestions.length}
preguntas de opción múltiple.
</p>

<p>
Y estas fueron tus respuestas a las últimas tres:
</p>

<div class="quiz-written-answers">
${writtenAnswers.map(item => `
<div class="quiz-answer">
<p><strong>${escapeQuizHTML(item.question)}</strong></p>
<p>${escapeQuizHTML(item.answer)}</p>
</div>
`).join("")}
</div>

<p>Gracias por jugar. Te amo.</p>
</div>
`;
}

showMultipleChoice();
}


/* =========================================
DÍA 4: VALE PARA EL CINE
========================================= */

function showVoucher() {
const voucher = createElement("div", "voucher-card");

voucher.innerHTML = `
<p class="voucher-label">A LITTLE DATE FOR US</p>
<div class="voucher-symbol">✦</div>
<h2>VALE POR</h2>
<h3>Una salida al cine</h3>
<p>Una película elegida por vos.</p>
<p>Las entradas las pago yo.</p>
<div class="voucher-footer">VÁLIDO PARA DOS · MARTI & TIAGO</div>
`;

surpriseContent.appendChild(voucher);
}


/* =========================================
DÍA 5: REGALO FÍSICO
========================================= */

function showPhysical(day) {
const card = createElement("div", "physical-card");

if (day === 5) {
card.innerHTML = `
<span class="physical-icon">✦</span>
<p>UN REGALO PARA ACOMPAÑARTE</p>
<h2>Para todos los días.</h2>
<p>
Algo para que uses, lleves contigo
y te acuerdes de mí.
</p>
<p>
Vas a tener que pedirmelo a mi :)
</p>
<small>te amo</small>
`;
} 

surpriseContent.appendChild(card);
}


/* =========================================
DÍA 6: PEQUEÑOS DETALLES
========================================= */

function showReveal() {
surpriseTitle.textContent = "Cosas que hacés sin darte cuenta";

surpriseText.textContent =
"Hay algunas cosas que hacés sin pensarlo demasiado, y probablemente ni te des cuenta de que las noto.";

surpriseContent.innerHTML = `
<div class="reveal-list">
<p>La forma en que me mirás cuando estoy hablando de algo que me entusiasma.</p>
<p>Cómo te acordás de detalles que te conté hace tiempo.</p>
<p>La manera en que me explicás cosas que te gustan.</p>
<p>Cómo cambia tu tono de voz cuando estás cansado.</p>
<p>La tranquilidad que transmitís cuando estoy preocupada.</p>
<p>Que cuando estás muy feliz o nervioso empezás a hacer bobadas.</p>
<p>Que cuando hay un silencio hacés ruidos raros para hacerme reír o para que no sea incómodo.</p>
<p>Que me decís que soy muy linda cuando estoy enojada.</p>
</div>

<p class="reveal-ending">
Y seguramente hay muchas más que todavía no se me ocurrieron.
Son pequeñas cosas, pero son muy tuyas.
</p>
`;
}


/* =========================================
DÍA 7: ELEGÍ TU AVENTURA
========================================= */

function showAdventure() {
const area = createElement("div", "adventure-area");

area.innerHTML = `
<p class="adventure-label">A STORY FOR TWO</p>
<h2>Es sábado y tenemos la tarde libre.</h2>
<p>¿Qué hacemos?</p>
`;

const result = createElement("p", "adventure-result");

const options = [
{
text: "Salir a recorrer algún lugar nuevo",
result: "Me encanta! ¿Pensamos juntos ?"
},
{
text: "Quedarnos juntos viendo una película",
result: "Demás! ¿Vamos a elegir la peli y a preparar algo rico?"
},
{
text: "Hacer una tarde de juegos?",
result: "No tenia muchas ideas, si elegiste esta, vas a tener que preparate porque ahora es competencia!"
}
];

options.forEach(option => {
const button = createButton(
option.text,
"adventure-option",
() => {
area.querySelectorAll("button").forEach(btn => {
btn.disabled = true;
});

result.textContent = option.result;
}
);

area.appendChild(button);
});

area.appendChild(result);
surpriseContent.appendChild(area);
}


/* =========================================
DÍA 8: MISIÓN
========================================= */

function showMission() {
const card = createElement("div", "mission-card");

card.innerHTML = `
<p class="mission-label">YOUR DECEMBER MISSION</p>
<span class="mission-symbol">✳</span>
<h2>Tu misión:</h2>
<p>
Elegí un día de diciembre para que hagamos
algo distinto.
</p>
<p>
Puede ser conocer un lugar nuevo,
probar algo diferente o
hacer un plan que nunca hacemos.
</p>
<small>La única regla: hacerlo juntos.</small>
`;

surpriseContent.appendChild(card);
}


/* =========================================
DÍA 9: MUSEO DE NOSOTROS
========================================= */

// Piezas del mural. "pos" es el lugar en la pared (no se cambia).
// type: photo, note, ticket, clip o sticker
// fix: wine, green, cream (pines) o tape (cinta). Sin fix = sin pin.
// rot = inclinación en grados. dx/dy = pequeño desplazamiento en px.
const muralPieces = [
{ type: "photo", pos: "a", src: "imagenes/nosotros.jpg", caption: "", fix: "wine", rot: -2 },
{ type: "note", pos: "b", text: "[Mi lugar favorito va a ser siempre donde estes tu]", tone: "cream", fix: "green", rot: 2.5 },
{ type: "sticker", pos: "c", text: "✦", rot: 8, dx: -6, dy: 10 },
{ type: "photo", pos: "d", src: "imagenes/candlelights.jpg", caption: "", fix: "cream", rot: 3 },
{ type: "photo", pos: "g", src: "imagenes/vinilo.jpg", caption: "", fix: "wine", rot: 2 },
{ type: "note", pos: "i", text: "[Nuestras charlas después de alguna discusción, que aunque no parezca me gustan mucho]", fix: "tape", rot: -2.5 },
{ type: "photo", pos: "j", src: "imagenes/franui.jpg", caption: "", fix: "cream", rot: 2 },
{ type: "note", pos: "k", text: "[Las tardes trabajando y escuchando musica juntos en tu cuarto]", tone: "beige", fix: "wine", rot: -1.5 },
{ type: "note", pos: "l", text: "[Tus cafés y los mates que tomamos juntos]", tone: "wine", fix: "cream", rot: 1.5 },
{ type: "sticker", pos: "m", text: "✳", rot: -10, dx: 6, dy: -6 }
];

function showGallery() {
const wall = createElement("div", "mural-wall");
const grid = createElement("div", "mural-grid");

muralPieces.forEach(piece => {
const classes = [
"mural-piece",
`piece-${piece.type}`,
`pos-${piece.pos}`
];

if (piece.fix) {
classes.push(`fix-${piece.fix}`);
}

if (piece.tone) {
classes.push(`tone-${piece.tone}`);
}

const element = createElement(
piece.type === "photo" ? "figure" : "div",
classes.join(" ")
);

element.style.setProperty("--rot", `${piece.rot || 0}deg`);
element.style.setProperty("--dx", `${piece.dx || 0}px`);
element.style.setProperty("--dy", `${piece.dy || 0}px`);

if (piece.type === "photo") {
element.innerHTML = `
<div class="photo-frame">
<img
src="${piece.src}"
alt="Recuerdo"
onerror="this.style.display='none'"
>
</div>
${piece.caption ? `<figcaption>${piece.caption}</figcaption>` : ""}
`;
} else if (piece.type === "ticket") {
element.innerHTML = `
<span class="ticket-label">${piece.label}</span>
<span class="ticket-text">${piece.text}</span>
`;
} else {
element.textContent = piece.text;
}

grid.appendChild(element);
});

wall.appendChild(grid);

const note = createElement(
"p",
"gallery-note",
"Este museo todavía tiene algunas piezas por descubrir."
);

surpriseContent.append(wall, note);
}


/* =========================================
DÍA 10: ALGO PARA ESTRENAR
========================================= */

function showOutfit() {
surpriseTitle.textContent = "Algo para estrenar";

surpriseText.textContent =
"En este regalo elegí algo para vos. Espero haber acertado con mis elecciones...";

surpriseContent.innerHTML = `
<div class="outfit-gift">
<p class="outfit-message">
Un pequeño regalo para que disfrutes,
lo uses y te acuerdes de mi.
</p>

<p class="outfit-signature">
Con cariño, Marti.
</p>
</div>
`;
}


/* =========================================
DÍA 11: BANDA SONORA
========================================= */

const soundtrack = [
{
title: "I Wanna Be Yours",
artist: "Arctic Monkeys",
album: "I Wanna Be Yours",
year: "2013",
cover: "portadas/i wanna be yours.png",
note: "La canción que me hizo acordar de aquel momento."
},

{
title: "Enamorado Tuyo",
artist: "El Cuarteto de Nos",
album: "Porfiado",
year: "2012",
cover: "portadas/enamorado tuyo.jpg",
note: "Una canción que me recuerda a cuando, el año pasado, trabajamos juntos en tu cuarto mientras la escuchábamos."
},

{
title: "Shivers",
artist: "Ed Sheeran",
album: "=",
year: "2021",
cover: "portadas/shivers.jpeg",
note: "Odio a Ed Sheeran, pero esta canción me recuerda a un momento específico: estaba sonando antes de que entráramos al show de Candlelights. Yo estaba súper emocionada, me sentía linda y muy feliz de estar contigo y compartir ese momento contigo."
},

{
title: "Nosotros",
artist: "Babasónicos",
album: "Anoche",
year: "2005",
cover: "portadas/nosotros .jpeg",
note: "Esta es una canción que me recuerda más a nuestro primer año, pero también me recuerda que, aunque tengamos defectos, nos elegimos todos los días."
},

{
title: "Songbird",
artist: "Oasis",
album: "Heathen Chemistry",
year: "2002",
cover: "portadas/songbird.jpeg",
note: "Y como no puede faltar: Oasis. Esta canción puede que no la conozcas tanto, pero expresa mi admiración y mi amor hacia ti."
}
];

function showPlaylist() {
surpriseTitle.textContent = "La banda sonora de nosotros";
surpriseText.textContent =
"Cinco canciones que guardan un pedacito de nuestra historia.";

surpriseContent.innerHTML = `
<div class="playlist">
${soundtrack.map(song => `
<div class="playlist-item">

<div class="album-art">
<img
src="${song.cover}"
alt="Portada de ${song.album}"
>
</div>

<div class="song-information">
<h3>${song.title}</h3>
<p class="song-artist">${song.artist}</p>
<p class="song-album">${song.album} · ${song.year}</p>
</div>

<p class="song-note">${song.note}</p>

</div>
`).join("")}
</div>
`;
}


/* =========================================
DÍA 12: MERIENDA
========================================= */

function showInvitation() {
const card = createElement("div", "invitation-card");

card.innerHTML = `
<p class="invitation-label">YOU ARE INVITED</p>
<span class="invitation-symbol">☕</span>
<h2>Esta vez invito yo.</h2>
<p>
Quiero invitarte a una merienda especial.
</p>
<p>
Algo rico, una mesa linda y un rato
para nosotros.
</p>
<div class="invitation-footer">
CON AMOR, MARTI
</div>
`;

surpriseContent.appendChild(card);
}


/* =========================================
DÍA 13: HOY TE CUIDO YO (SPA)
========================================= */

function showSpa() {
surpriseTitle.textContent = "Hoy te cuido yo";
surpriseText.textContent =
"Hoy preparamos un momento para desconectar de todo.";

surpriseContent.innerHTML = `
<div class="spa-gift">
<h3>Tu día de relax</h3>
<p>Skincare, masajes, cuidado de manos, uñas y música.</p>
<p>Por un rato, no hay nada de qué preocuparse.</p>
<p>Hoy me encargo yo.</p>
</div>
`;
}


/* =========================================
DÍA 14: ABRÍ CUANDO…
========================================= */

function showEnvelopes() {
surpriseContent.innerHTML = `
<div class="envelopes-gift">
<p class="envelopes-label">FOR THE RIGHT MOMENT</p>

<p class="envelopes-intro">
Cada sobre tiene su propia ocasión.
Guardalos y abrilos cuando realmente
los necesites.
</p>

<div class="envelopes-row">
<div class="envelope-mini">
<span>Abrí cuando</span>
<strong>me extrañes</strong>
</div>
<div class="envelope-mini">
<span>Abrí cuando</span>
<strong>tengas un día complicado</strong>
</div>
<div class="envelope-mini">
<span>Abrí cuando</span>
<strong>necesites reírte</strong>
</div>
<div class="envelope-mini">
<span>Abrí cuando</span>
<strong>quieras sentirte acompañado</strong>
</div>
</div>

<p class="envelopes-note">
Los sobres no están acá: te los doy en persona.
</p>
</div>
`;
}


/* =========================================
DÍA 15: REGALO ESPECIAL
========================================= */

function showPhysical15() {
surpriseTitle.textContent = "Un regalo especial";
surpriseText.textContent =
"Hay algo que elegí especialmente para vos.";

surpriseContent.innerHTML = `
<div class="physical-card">
<p>Un pequeño misterio que vas a tener que descubrir.</p>
<p>Espero que te guste.</p>
<p>Con cariño, Marti.</p>
</div>
`;
}


/* =========================================
DÍA 16: UN RECUERDO EN MOVIMIENTO (VIDEO)
========================================= */

function showVideo() {
surpriseTitle.textContent = "Un recuerdo en movimiento";
surpriseText.textContent =
"Un recuerdo para guardar y volver a mirar.";

surpriseContent.innerHTML = `
<div class="video-gift">
<video controls playsinline preload="metadata">
<source src="videos/recuerdo.mp4" type="video/mp4">
Tu navegador no puede reproducir este video.
</video>

<a href="videos/recuerdo.mp4" download="Un-recuerdo-para-vos.mp4">
Guardar este recuerdo
</a>
</div>
`;
}


/* =========================================
DÍA 17: CÁPSULA DEL TIEMPO
========================================= */

const capsuleSections = [
{
eyebrow: "1 · Mirar hacia atrás",
title: "Nuestro pasado",
questions: [
"¿Qué momento de este último año te gustaría poder volver a vivir?",
"¿Qué recuerdo nuestro te hace sonreír cada vez que lo pensás?",
"¿Qué fue algo que no esperabas de nuestra relación?",
"¿Qué descubriste de mí que no sabías al principio?"
]
},
{
eyebrow: "2 · Mirarnos hoy",
title: "Nuestro presente",
questions: [
"¿Qué es lo que más disfrutás de nosotros actualmente?",
"¿Qué pequeña costumbre nuestra te gustaría que nunca perdiéramos?",
"¿En qué sentís que cambiamos desde que nos conocimos?",
"¿Hay algo que te gustaría que hiciéramos más seguido?"
]
},
{
eyebrow: "3 · Pensar hacia adelante",
title: "Nuestro futuro",
questions: [
"¿Qué experiencia te gustaría que viviéramos juntos?",
"¿Qué lugar te gustaría conocer conmigo?",
"¿Cómo imaginás que vamos a estar dentro de un año?",
"¿Qué te gustaría que nunca cambiara entre nosotros?"
]
}
];

function showCapsule() {
surpriseContent.innerHTML = `
<div class="capsule-gift">

<p class="capsule-lead">
La idea de hoy es tomarnos un momento para nosotros.
Prepará un mate, un café o lo que más te guste.
Busquemos un lugar tranquilo y dediquemos un rato
a conversar, recordar y pensar.
</p>

<p class="capsule-lead">
No es un juego para responder rápido ni hay respuestas correctas.
Son preguntas para reflexionar, conocernos un poquito más
y recordar lo que estamos construyendo juntos.
</p>

${capsuleSections.map(section => `
<div class="capsule-section">
<p class="capsule-eyebrow">${section.eyebrow}</p>
<h3>${section.title}</h3>
<ul class="capsule-list">
${section.questions.map(question => `<li>${question}</li>`).join("")}
</ul>
</div>
`).join("")}

<div class="capsule-section">
<p class="capsule-eyebrow">4 · Guardar para después</p>
<h3>Nuestro futuro yo</h3>
<p>
Para terminar, cada uno va a escribir una carta dirigida
a nuestras versiones de diciembre de 2027.
</p>
<p>Algunas ideas para incluir:</p>
<ul class="capsule-list">
<li>Qué sentís por el otro hoy.</li>
<li>Qué esperás para el próximo año.</li>
<li>Qué deseás que sigamos compartiendo.</li>
<li>Un mensaje que quieras que tu yo del futuro recuerde.</li>
</ul>
</div>

<div class="capsule-box">
<p class="capsule-label">NUESTRA CÁPSULA</p>
<p>
Vamos a guardar las dos cartas, nuestras respuestas,
algunas predicciones y una foto de este día en una caja.
</p>
<p>
La vamos a cerrar y dejar guardada hasta diciembre de 2027.
</p>
<p class="capsule-closing">
Una pequeña parte de nosotros, en este momento de nuestras vidas,
para volver a descubrirla dentro de un año.
</p>
</div>

</div>
`;
}


/* =========================================
DÍA 18: UN DESAYUNO PARA VOS
========================================= */

function showBreakfast() {
surpriseContent.innerHTML = `
<div class="breakfast-menu">
<p class="breakfast-label">BREAKFAST, JUST FOR YOU</p>
<h2>Menú del día</h2>

<div class="breakfast-items">
<div class="breakfast-item">
<strong>[Ítem 1]</strong>
<span>[Detalle personal, opcional]</span>
</div>
<div class="breakfast-item">
<strong>[Ítem 2]</strong>
<span>[Detalle personal, opcional]</span>
</div>
<div class="breakfast-item">
<strong>[Ítem 3]</strong>
<span>[Detalle personal, opcional]</span>
</div>
<div class="breakfast-item">
<strong>[Ítem 4]</strong>
<span>[Detalle personal, opcional]</span>
</div>
</div>

<p class="breakfast-footer">[Escribir acá una frase final tuya]</p>
</div>
`;
}


/* =========================================
DÍA 19: UNA NOCHE ESPECIAL
========================================= */

function showSodre() {
const voucher = createElement("div", "voucher-card voucher-theatre");

voucher.innerHTML = `
<p class="voucher-label">A NIGHT OUT, JUST FOR US</p>
<div class="voucher-symbol">✦</div>
<h2>VALE POR</h2>
<h3>Una salida al Sodre o al Teatro Solís</h3>
<p>Vos elegís qué espectáculo queremos ver y yo invito.</p>
<p>La entrada y la salida quedan a tu cargo. Es un plan para compartir juntos.</p>
<div class="voucher-footer">VÁLIDO PARA DOS · MARTI & TIAGO</div>
`;

surpriseContent.appendChild(voucher);
}


/* =========================================
DÍA 20: DIEZ COSAS PARA 2027
========================================= */

// Completar los diez planes. "note" es una línea chica opcional.
const plans2027 = [
{ title: "[Plan 1]", note: "" },
{ title: "[Plan 2]", note: "" },
{ title: "[Plan 3]", note: "" },
{ title: "[Plan 4]", note: "" },
{ title: "[Plan 5]", note: "" },
{ title: "[Plan 6]", note: "" },
{ title: "[Plan 7]", note: "" },
{ title: "[Plan 8]", note: "" },
{ title: "[Plan 9]", note: "" },
{ title: "[Plan 10]", note: "" }
];

function showPlans2027() {
const storageKey = "lista-2027-cumplidos";
let done = [];

try {
done = JSON.parse(localStorage.getItem(storageKey)) || [];
} catch (error) {
done = [];
}

const card = createElement("div", "plans-card");

card.innerHTML = `
<p class="plans-label">2027 · A LIST FOR TWO</p>
<p class="plans-hint">Tocá cada plan cuando lo cumplamos.</p>
`;

const list = createElement("div", "plans-list");

plans2027.forEach((plan, index) => {
const item = createElement("button", "plans-item");
item.type = "button";

item.innerHTML = `
<span class="plans-number">${String(index + 1).padStart(2, "0")}</span>
<span class="plans-text">
<strong>${plan.title}</strong>
${plan.note ? `<em>${plan.note}</em>` : ""}
</span>
<span class="plans-check" aria-hidden="true"></span>
`;

if (done.includes(index)) {
item.classList.add("is-done");
}

item.addEventListener("click", () => {
item.classList.toggle("is-done");

const nowDone = Array.from(list.querySelectorAll(".plans-item"))
.map((element, i) => element.classList.contains("is-done") ? i : null)
.filter(i => i !== null);

try {
localStorage.setItem(storageKey, JSON.stringify(nowDone));
} catch (error) {
// si el navegador no deja guardar, la lista sigue funcionando
}
});

list.appendChild(item);
});

card.appendChild(list);
surpriseContent.appendChild(card);
}


/* =========================================
DÍA 21: UNA CENA PARA NOSOTROS
========================================= */

function showDinner() {
surpriseTitle.textContent = "Una cena para nosotros";
surpriseText.textContent =
"Esta noche quiero que disfrutemos de algo especial.";

surpriseContent.innerHTML = `
<div class="dinner-gift">
<h3>Una noche especial</h3>
<p>Una cena preparada por mí, en casa.</p>
<p>Una mesa para dos y una noche para disfrutar juntos.</p>
<p>Vos solamente tenés que venir.</p>
</div>
`;
}


/* =========================================
DÍA 22: VALE POR UNA TREGUA
========================================= */

function showTruce() {
const voucher = createElement("div", "voucher-card voucher-truce");

voucher.innerHTML = `
<p class="voucher-label">A TRUCE BETWEEN US</p>
<div class="voucher-symbol">✳</div>
<h2>VALE POR</h2>
<h3>Una tregua</h3>
<p>A cambio, prometo dejar de estar enojada, darte un abrazo y un beso y que hagamos las paces.</p>
<small>Válido para una (1) reconciliación o las que sean necesarias (si de verdad es una boludez).</small>
<div class="voucher-footer">MARTI & TIAGO</div>
`;

surpriseContent.appendChild(voucher);
}


/* =========================================
DÍA 24: LA ÚLTIMA SORPRESA
========================================= */

function showFinal() {
surpriseTitle.textContent = "La última sorpresa";
surpriseText.textContent =
"Un último detalle para cerrar diciembre.";

surpriseContent.innerHTML = `
<div class="final-gift">
<h3>24 días, muchos recuerdos.</h3>
<p>Quería que este diciembre tuviera algo distinto.</p>
<p>Espero que cada sorpresa te haya dejado un recuerdo lindo.</p>
<p>Gracias por compartir tantos momentos conmigo.</p>
<p>Con cariño, Marti.</p>
</div>
`;
}


/* =========================================
MOSTRAR CONTENIDO SEGÚN EL REGALO
========================================= */

function showGift(surprise, day) {
surpriseContent.innerHTML = "";

switch (surprise.type) {
case "letter":
showLetter();
break;

case "song":
showSong();
break;

case "quiz":
showQuiz();
break;

case "voucher":
showVoucher();
break;

case "physical":
showPhysical(day);
break;

case "reveal":
showReveal();
break;

case "adventure":
showAdventure();
break;

case "mission":
showMission();
break;

case "gallery":
showGallery();
break;

case "outfit":
showOutfit();
break;

case "playlist":
showPlaylist();
break;

case "invitation":
showInvitation();
break;

case "spa":
showSpa();
break;

case "envelopes":
showEnvelopes();
break;

case "physical15":
showPhysical15();
break;

case "video":
showVideo();
break;

case "capsule":
showCapsule();
break;

case "breakfast":
showBreakfast();
break;

case "sodre":
showSodre();
break;

case "plans2027":
showPlans2027();
break;

case "dinner":
showDinner();
break;

case "truce":
showTruce();
break;

case "final":
showFinal();
break;
}
}


/* =========================================
FECHA ACTUAL EN URUGUAY
========================================= */

function getUruguayDate() {
const parts = new Intl.DateTimeFormat("en-US", {
timeZone: "America/Montevideo",
year: "numeric",
month: "numeric",
day: "numeric"
}).formatToParts(new Date());

const dateParts = {};

parts.forEach(part => {
dateParts[part.type] = Number(part.value);
});

return {
year: dateParts.year,
month: dateParts.month,
day: dateParts.day
};
}


/* =========================================
ABRIR REGALO
========================================= */

function openGift(day) {
const surprise = surprises[day - 1];

surpriseNumber.textContent = `DÍA ${day}`;

if (surprise) {
surpriseTitle.textContent = surprise.title;
surpriseText.textContent = surprise.text;

giftPage.className =
surprise.type === "letter"
? "gift-page letter-page"
: "gift-page experience-page";

showGift(surprise, day);
} else {
surpriseTitle.textContent = "Todavía falta descubrirlo";
surpriseText.textContent =
"Esta sorpresa está esperando su momento.";

surpriseContent.innerHTML = "";
giftPage.className = "gift-page experience-page";
}

giftScreen.classList.remove("hidden");
giftScreen.classList.remove("gift-visible");

void giftScreen.offsetWidth;

giftScreen.classList.add("gift-visible");
}


/* =========================================
CREAR LOS 24 DÍAS
========================================= */

const currentDate = getUruguayDate();

const isDecember =
currentDate.year === 2026 &&
currentDate.month === 12;

const currentDay = isDecember ? currentDate.day : 0;

for (let day = 1; day <= 24; day++) {
const button = document.createElement("button");

button.classList.add("day");
button.textContent = String(day).padStart(2, "0");

if (!PREVIEW_MODE && (!isDecember || day > currentDay)) {
button.disabled = true;
}

button.addEventListener("click", () => {
openGift(day);
});

daysGrid.appendChild(button);
}


/* =========================================
VOLVER AL CALENDARIO
========================================= */

backButton.addEventListener("click", () => {
giftScreen.classList.add("hidden");
giftScreen.classList.remove("gift-visible");
});
