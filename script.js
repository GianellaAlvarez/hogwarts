// ESTRELLAS

const stars = document.getElementById("stars");

for(let i=0;i<160;i++){

    const star=document.createElement("span");
    star.className="star";

    const size=Math.random()*2.5+1;

    star.style.width=size+"px";
    star.style.height=size+"px";
    star.style.left=Math.random()*100+"%";
    star.style.top=Math.random()*100+"%";
    star.style.animationDelay=Math.random()*5+"s";
    star.style.animationDuration=(4+Math.random()*5)+"s";

    stars.appendChild(star);
}

// PARTÍCULAS MÁGICAS

const magic=document.getElementById("magic");

function magicBurst(){

    for(let i=0;i<30;i++){

        const spark=document.createElement("span");

        spark.className="spark";
        spark.textContent=["✦","✨","·"][Math.floor(Math.random()*3)];

        spark.style.left=Math.random()*100+"vw";
        spark.style.top=Math.random()*100+"vh";
        spark.style.fontSize=(10+Math.random()*16)+"px";

        magic.appendChild(spark);

        setTimeout(()=>spark.remove(),3000);
    }
}

// ABRIR CARTA

document.getElementById("open").addEventListener("click",()=>{

    document.getElementById("intro").classList.add("hide");

    magicBurst();

});

// SOMBRERO SELECCIONADOR

let sorted=false;

function sortingHat(){

    if(sorted)return;

    sorted=true;

    const hat=document.getElementById("hat");
    const button=document.getElementById("sortButton");
    const hint=document.getElementById("hatHint");
    const result=document.getElementById("houseResult");

    button.disabled=true;
    button.style.opacity=".4";

    hat.classList.add("thinking");

    hint.textContent="Hmmmm... déjame pensar...";

    magicBurst();

    setTimeout(()=>{
        hint.textContent="Hay algo especial en ti...";
    },2000);

    setTimeout(()=>{
        hint.textContent="¡Ya lo tengo!";
        magicBurst();
    },3800);

    setTimeout(()=>{

        hat.classList.remove("thinking");

        result.classList.add("show");

        hint.textContent="¡EL SOMBRERO HA HABLADO!";

        result.scrollIntoView({
            behavior:"smooth",
            block:"nearest"
        });

        magicBurst();

    },5000);

}

document.getElementById("sortButton")
.addEventListener("click",sortingHat);

// CARTAS DE PERSONAJES

function flipCharacter(card){

    card.classList.toggle("flipped");

    magicBurst();

}

// DOBBY

function dobbyMessage(){

    document.getElementById("dobbyMessage")
    .classList.toggle("show");

    magicBurst();

}

// OBJETOS MÁGICOS

function revealObject(object){

    object.classList.toggle("active");

    magicBurst();

}

// TRIVIA DE HOGWARTS

const quizQuestions = {
    facil: [
        {q:"¿Cómo se llama el colegio de magia al que asiste Harry?",a:["Beauxbatons","Hogwarts","Durmstrang","Ilvermorny"],c:1,e:"Harry estudia en el Colegio Hogwarts de Magia y Hechicería."},
        {q:"¿Cómo se llama la lechuza de Harry?",a:["Crookshanks","Errol","Hedwig","Fawkes"],c:2,e:"Hedwig es la lechuza blanca que acompaña a Harry."},
        {q:"¿Qué deporte mágico se juega volando en escobas?",a:["Quidditch","Ajedrez mágico","Gobstones","Exploding Snap"],c:0,e:"El Quidditch se juega sobre escobas y tiene varias posiciones."},
        {q:"¿De qué color son principalmente los uniformes de Gryffindor?",a:["Verde y plata","Azul y bronce","Amarillo y negro","Rojo y dorado"],c:3,e:"Gryffindor se representa con rojo y dorado."},
        {q:"¿Quién es el mejor amigo pelirrojo de Harry?",a:["Neville Longbottom","Ron Weasley","Draco Malfoy","Cedric Diggory"],c:1,e:"Ron Weasley se convierte en uno de los mejores amigos de Harry."},
        {q:"¿Qué criatura es Dobby?",a:["Un duende","Un hipogrifo","Un elfo doméstico","Un trol"],c:2,e:"Dobby es un elfo doméstico que consigue su libertad."},
        {q:"¿Qué asignatura enseña la profesora McGonagall?",a:["Pociones","Herbología","Adivinación","Transformaciones"],c:3,e:"Minerva McGonagall es profesora de Transformaciones."},
        {q:"¿Cuál es el símbolo de Hufflepuff?",a:["Un tejón","Un león","Un águila","Una serpiente"],c:0,e:"El tejón representa a Hufflepuff, la casa de la lealtad y la constancia."},
        {q:"¿Qué plataforma hay que atravesar para tomar el Expreso de Hogwarts?",a:["7 y medio","9 y tres cuartos","10 y un cuarto","8 y medio"],c:1,e:"El tren parte del andén nueve y tres cuartos de King's Cross."},
        {q:"¿Qué objeto permite jugar al Quidditch y atrapar la pequeña bola dorada?",a:["Una varita","Un caldero","Una escoba","Una capa"],c:2,e:"Los jugadores vuelan en escoba y el buscador intenta atrapar la Snitch Dorada."}
    ],
    medio: [
        {q:"¿Quién fue el primer propietario conocido de la capa de invisibilidad de Harry?",a:["James Potter","Albus Dumbledore","Ignotus Peverell","Sirius Black"],c:2,e:"La capa perteneció originalmente a Ignotus Peverell, uno de los tres hermanos."},
        {q:"¿Qué forma tiene el Patronus de Hermione?",a:["Una nutria","Una liebre","Un gato","Un cisne"],c:0,e:"El Patronus de Hermione Granger tiene forma de nutria."},
        {q:"¿Cómo se llama el hipogrifo de Hagrid?",a:["Firenze","Buckbeak","Aragog","Norbert"],c:1,e:"Buckbeak es el hipogrifo que Harry y Hermione ayudan a salvar."},
        {q:"¿Qué posición ocupa Harry en el equipo de Quidditch de Gryffindor?",a:["Guardián","Golpeador","Cazador","Buscador"],c:3,e:"Harry es el buscador de Gryffindor."},
        {q:"¿Quién destruye el diario de Tom Riddle?",a:["Ron Weasley","Harry Potter","Hermione Granger","Ginny Weasley"],c:1,e:"Harry destruye el diario con un colmillo de basilisco en la Cámara de los Secretos."},
        {q:"¿Cuál es el nombre completo de Nick Casi Decapitado?",a:["Sir Nicholas de Mimsy-Porpington","Sir Nicholas Flamel","Nicholas Barrow","Nigel de Hogwarts"],c:0,e:"Su nombre completo es Sir Nicholas de Mimsy-Porpington."},
        {q:"¿Qué forma tiene el Patronus de Luna Lovegood en las películas?",a:["Un gato","Una liebre","Un caballo","Una ardilla"],c:1,e:"En las películas, el Patronus de Luna tiene forma de liebre."},
        {q:"¿Quién es el guardián de las llaves y terrenos de Hogwarts durante gran parte de la historia?",a:["Filch","Lupin","Hagrid","Snape"],c:2,e:"Rubeus Hagrid es el guardián de las llaves y terrenos de Hogwarts."},
        {q:"¿Qué asignatura imparte el profesor Flitwick?",a:["Encantamientos","Pociones","Astronomía","Cuidado de Criaturas Mágicas"],c:0,e:"Filius Flitwick enseña Encantamientos."},
        {q:"¿Qué objeto destruye el Horrocrux que hay dentro del guardapelo de Slytherin?",a:["La espada de Gryffindor","La varita de saúco","Un colmillo de basilisco","Fuego maldito"],c:0,e:"Ron destruye el guardapelo con la espada de Gryffindor."}
    ],
    dificil: [
        {q:"¿Cuál es el número de la bóveda de Gringotts que Hagrid visita con Harry en su primer año?",a:["713","394","687","711"],c:0,e:"La cámara 713 contiene inicialmente un pequeño paquete que Hagrid recoge por encargo de Dumbledore."},
        {q:"¿Qué contraseña permite entrar a la sala común de Gryffindor cuando Harry comienza su primer curso?",a:["Fortuna Major","Caput Draconis","Mimbulus Mimbletonia","Dissendium"],c:1,e:"La contraseña inicial que aparece en la historia es «Caput Draconis»."},
        {q:"¿Cómo se llama la madre de Sirius Black?",a:["Walburga Black","Andromeda Black","Narcissa Black","Druella Black"],c:0,e:"Walburga Black es la madre de Sirius y Regulus."},
        {q:"¿Qué criatura tira de los carruajes de Hogwarts y solo pueden ver quienes han presenciado la muerte?",a:["Hipogrifos","Thestrals","Centauros","Grindylows"],c:1,e:"Los thestrals son criaturas aladas esqueléticas que solo algunas personas pueden ver."},
        {q:"¿Cuál es el segundo nombre de Albus Dumbledore?",a:["Percival","Wulfric","Brian","Los tres anteriores"],c:3,e:"Su nombre completo es Albus Percival Wulfric Brian Dumbledore."},
        {q:"¿Qué objeto utiliza Hermione para asistir a varias clases al mismo tiempo?",a:["Un giratiempo","Un espejo doble","Una brújula encantada","Un traslador"],c:0,e:"Hermione utiliza un giratiempo durante su tercer curso."},
        {q:"¿Quién escribió el libro «Los cuentos de Beedle el Bardo»?",a:["Gilderoy Lockhart","Beedle el Bardo","Bathilda Bagshot","Xenophilius Lovegood"],c:1,e:"Beedle el Bardo es el autor ficticio de la colección de cuentos mágicos."},
        {q:"¿Qué núcleo tiene la varita de Voldemort?",a:["Pelo de unicornio","Pluma de fénix","Fibra de corazón de dragón","Pelo de cola de thestral"],c:1,e:"La varita de Voldemort contiene una pluma de Fawkes, el mismo fénix que la de Harry."},
        {q:"¿Cuál es el nombre del elfo doméstico de la familia Black?",a:["Winky","Kreacher","Hokey","Dobby"],c:1,e:"Kreacher sirvió a la familia Black y más tarde quedó vinculado a Harry."},
        {q:"¿Qué frase aparece grabada en la tumba de los padres de Harry?",a:["La magia nunca muere","El último enemigo que será destruido es la muerte","Siempre juntos","El amor vence al miedo"],c:1,e:"La frase procede de la Primera Carta a los Corintios: «El último enemigo que será destruido es la muerte»."}
    ]
};

let currentQuizLevel = "facil";
let currentQuizQuestions = [];
let currentQuizIndex = 0;
let currentQuizScore = 0;
let quizAnswered = false;

function startQuiz(level) {
    currentQuizLevel = level;
    currentQuizQuestions = quizQuestions[level];
    currentQuizIndex = 0;
    currentQuizScore = 0;
    document.getElementById("quizLevels").style.display = "none";
    document.getElementById("quizResult").classList.remove("show");
    document.getElementById("quizPanel").classList.add("show");
    document.getElementById("quizLevelLabel").textContent =
        level === "facil" ? "NIVEL FÁCIL" : level === "medio" ? "NIVEL MEDIO" : "NIVEL DIFÍCIL";
    renderQuestion();
    magicBurst();
    document.getElementById("quiz").scrollIntoView({behavior:"smooth",block:"start"});
}

function renderQuestion() {
    const item = currentQuizQuestions[currentQuizIndex];
    quizAnswered = false;
    document.getElementById("quizProgressText").textContent =
        `PREGUNTA ${currentQuizIndex + 1} DE 10`;
    document.getElementById("quizQuestionNumber").textContent =
        `PREGUNTA ${String(currentQuizIndex + 1).padStart(2,"0")}`;
    document.getElementById("quizQuestion").textContent = item.q;
    document.getElementById("quizProgress").style.width =
        `${((currentQuizIndex + 1) / 10) * 100}%`;
    document.getElementById("quizScore").textContent = `ACIERTOS: ${currentQuizScore}`;
    document.getElementById("quizFeedback").textContent = "";
    const answers = document.getElementById("quizAnswers");
    answers.innerHTML = "";
    item.a.forEach((answer,index) => {
        const button = document.createElement("button");
        button.className = "quiz-answer";
        button.textContent = `${String.fromCharCode(65 + index)}. ${answer}`;
        button.type = "button";
        button.addEventListener("click",() => chooseAnswer(index));
        answers.appendChild(button);
    });
    const next = document.getElementById("quizNext");
    next.disabled = true;
    next.textContent = currentQuizIndex === 9 ? "VER RESULTADO ✦" : "SIGUIENTE ✦";
}

function chooseAnswer(selected) {
    if (quizAnswered) return;
    quizAnswered = true;
    const item = currentQuizQuestions[currentQuizIndex];
    const buttons = [...document.querySelectorAll(".quiz-answer")];
    buttons.forEach((button,index) => {
        button.disabled = true;
        if (index === item.c) button.classList.add("correct");
        if (index === selected && selected !== item.c) button.classList.add("wrong");
    });
    const feedback = document.getElementById("quizFeedback");
    if (selected === item.c) {
        currentQuizScore++;
        feedback.textContent = `¡Correcto! ${item.e}`;
    } else {
        feedback.textContent = `No era esa, pero siempre se puede aprender. ${item.e}`;
    }
    document.getElementById("quizScore").textContent = `ACIERTOS: ${currentQuizScore}`;
    document.getElementById("quizNext").disabled = false;
}

function nextQuestion() {
    if (!quizAnswered) return;
    if (currentQuizIndex < 9) {
        currentQuizIndex++;
        renderQuestion();
    } else {
        showQuizResult();
    }
}

function showQuizResult() {
    document.getElementById("quizPanel").classList.remove("show");
    const result = document.getElementById("quizResult");
    result.classList.add("show");
    document.getElementById("quizResultScore").textContent = `${currentQuizScore} / 10`;
    let title, message;
    if (currentQuizScore === 10) {
        title = "¡Una auténtica experta, Clara!";
        message = "¡Has conseguido la puntuación perfecta! El mismísimo Dumbledore estaría orgulloso.";
    } else if (currentQuizScore >= 7) {
        title = "¡Muy bien hecho!";
        message = "Se nota que conoces muy bien el mundo mágico. ¡Tienes madera de bruja experta!";
    } else if (currentQuizScore >= 4) {
        title = "¡Buen trabajo!";
        message = "Has demostrado que sabes unas cuantas cosas de Hogwarts. Siempre queda algún secreto por descubrir.";
    } else {
        title = "¡Toda aventura empieza aprendiendo!";
        message = "No pasa nada: Hogwarts está lleno de libros y secretos. ¡Puedes intentarlo otra vez!";
    }
    document.getElementById("quizResultTitle").textContent = title;
    document.getElementById("quizResultText").textContent = message;
    result.scrollIntoView({behavior:"smooth",block:"center"});
    magicBurst();
}

function restartQuiz() {
    startQuiz(currentQuizLevel);
}

function changeQuizLevel() {
    document.getElementById("quizPanel").classList.remove("show");
    document.getElementById("quizResult").classList.remove("show");
    document.getElementById("quizLevels").style.display = "grid";
    document.getElementById("quiz").scrollIntoView({behavior:"smooth",block:"start"});
}

// APARICIONES AL DESPLAZARSE

const observer=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

},{threshold:.12});

document.querySelectorAll(".reveal").forEach(element=>{
    observer.observe(element);
});

// VOLVER ARRIBA

function backToTop(){

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

    magicBurst();

}
