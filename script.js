//DOM ELEMENTS
//criando pontes do HTML ao meu arquivo JS usando (document.getElementById) - a funcao doucument.getElementById busca o HTML. A const que recebe o getElementById é como um controle remoto: através dela, você liga, desliga ou muda o texto daquela tag específica.
const  startContainer = document.getElementById("start-container");
const startScreen = document.getElementById("start-screen");
const questionText = document.getElementById("question-text");
const startBtn = document.getElementById("start-btn");
const quizScreen = document.getElementById("quiz-screen");
const quizHeader = document.getElementById("quiz-header");
const quizInfo = document.getElementById("quiz-info");
const currentQuestion = document.getElementById("current-question");
const totalQuestions = document.getElementById("total-questions");
const score = document.getElementById("score");
const progress = document.getElementById("progress");
const resultScreen =document.getElementById("result-screen");
const resultMessage = document.getElementById("result-message");
const restartBtn = document.getElementById("restart-btn");
const maxScoreSpan = document.getElementById("max-score");
const finalScoreSpan = document.getElementById("final-score");

//array, ( NAO ESTA NO HTML) é uma lista, que nesse caso é uma lista de objetos ( cada objeto é uma pergunta com suas respostas). Relação entre Array's e getElementById - o javaScript pega uma informação que esta no array e usa a "ponte" (const do elemento getElementbyId) para "escrever" essa informação no HTML.
const questions = [
  {
    question: "Sound waves travel faster in water than in air.",
    answers: [
      { text: "False", correct: false },
      { text: "True", correct: true },
    ],
  },
  {
    question: "An object in motion will stay in motion unless acted upon by an external force.",
    answers: [
      { text: "False", correct: false },
      { text: "True", correct: true },
    ],
  },
  {
    question: "The speed of light is slower than the speed of sound.",
    answers: [
      { text: "False", correct: true }, // Light is much faster, so the statement is False
      { text: "True", correct: false },
    ],
  },
  {
    question: "The acceleration due to gravity on the Moon is the same as on Earth.",
    answers: [
      { text: "False", correct: true }, // Moon gravity is 1/6th of Earth's
      { text: "True", correct: false },
    ],
  },
  {
    question: "A magnifying glass uses a convex lens to enlarge images.",
    answers: [
      { text: "False", correct: false },
      { text: "True", correct: true },
    ],
  }
];

// vamos agora realizar a iniciação de variáveis de estado. utilizaremos  avariavel let, que é responsável por atribuir valoes; esta variavel aceita mudancas

    let currentQuestionIndex = 0;

//utilizaremos a variável currentquestionindex, devido a sua funcionabilidade, que pode ser assemilada com um marcador de paginas. Nesse caso, ela servirá para saber qual perfunta do array, devera ser mostrada.

    let currentScore = 0;
    let answersDisabled = false;
//[ ] Variáveis Globais: currentQuestionIndex, currentScore e answersDisabled estão no topo porque precisam ser acessadas por todas as funções do código.

    totalQuestions.textContent = questions.length;
    maxScoreSpan.textContent = questions.length;
//Nota: O .length retorna a quantidade real de itens (ex: 5). Já o currentQuestionIndex acessa as posições começando do 0 (0 a 4). Essa é a diferença entre contar (length) e localizar (index).

    startBtn.addEventListener("click", startQuiz); //event listener para o botão de início do quiz, que chama a função startQuiz quando clicado
    restartBtn.addEventListener("click", restartQuiz);   
    restartBtn.addEventListener("click", () => {
    location.reload(); 
});

    //a funcao currentQuestionIndex é como um marcador de paginas, ela serve para saber qual pergunta do array deve ser mostrada. A função startQuiz é chamada quando o botão de início do quiz é clicado, e a função restartQuiz é chamada quando o botão de resultado é clicado. Essas funções são responsáveis por iniciar e reiniciar o quiz, respectivamente.

    function startQuiz() {
    currentQuestionIndex = 0; //reseta o marcador de paginas para a primeira pergunta
    currentScore = 0; //reseta a pontuação para zero
    startContainer.style.display = "none"; //esconde a tela de início
    quizScreen.classList.add("active"); //mostra a tela do quiz

    showQuestion(); //chama a função para mostrar a primeira pergunta, agora que ja limpamos tudo e trocamos a tela, chame showQuestion para mostrar a primeira pergunta.
     quizScreen.classList.add("active"); //mostra a tela do quiz    
}

    //chamando a função startQuiz para iniciar o quiz quando o botão de início for clicado, e a função restartQuiz para reiniciar o quiz quando o botão de resultado for clicado.

//renderizacao dinamica das perguntas e respostas: a função showQuestion é responsável por mostrar a pergunta atual e suas respostas. Ela limpa a tela, pega a pergunta atual do array usando o marcador de paginas (currentQuestionIndex), atualiza os textos da pergunta e do número da questão no HTML, cria os botões de resposta dinamicamente com base nas respostas da pergunta atual, e atualiza a barra de progresso. A função selectAnswer é chamada quando um botão de resposta é clicado, e ela verifica se a resposta está correta, atualiza a pontuação, e prepara para mostrar a próxima pergunta.

    function showQuestion() {
        answersDisabled = false; //reseta a variável para permitir que o usuário possa clicar nas respostas
     const question = questions[currentQuestionIndex]; //pega a pergunta atual do array usando o marcador de paginas

     const questiontext = document.getElementById("question-text"); //pega o elemento HTML onde a pergunta será exibida; utiliza a "ponte" para escrever a pergunta no HTML.

     questiontext.textContent = question.question; //atualiza o texto da pergunta no HTML com a pergunta atual do array
    
     currentQuestion.textContent = currentQuestionIndex + 1; //atualiza o número da questão atual no HTML, adicionando 1 para mostrar a contagem correta (1 a 5)

    //limpa os botões de resposta anteriores antes de criar os novos
        const optionsContainer = document.getElementById("options-container"); //pega o elemento HTML onde os botões de resposta serão exibidos-- utiliza a "ponte" para escrever os botões no HTML.
        optionsContainer.innerHTML = ""; //limpa o conteúdo anterior do container de opções para evitar que os botões se acumulem

        //vamos agora atrvez de um loop criar os botões de resposta dinamicamente com base nas respostas da pergunta atual. Para cada resposta, criamos um botão, definimos seu texto, adicionamos uma classe para estilização, e guardamos se é a resposta correta usando dataset. Também adicionamos um event listener para cada botão, que chama a função selectAnswer quando clicado.
        question.answers.forEach(answer => {

            const button = document.createElement("button"); //cria um novo elemento de botão
            button.textContent = answer.text; //define o texto do botão 
            button.classList.add("answers-btn"); //adiciona uma classe para estilização do botão
            button.dataset.correct = answer.correct; //guarda se a resposta é correta ou não usando dataset, isso pode ser útil para verificar a resposta depois e para aplicar estilos diferentes
            button.addEventListener("click", (e) => { //adiciona um event listener para o botão, que chama a função selectAnswer quando clicado
                selectAnswer(e, answer); //passa o evento e a resposta selecionada para a função selectAnswer
            });
            optionsContainer.appendChild(button); //adiciona o botão ao container de opções no HTML
        });
        

 }
function selectAnswer(event, answer) {

    if (answersDisabled) return; //se as respostas já estiverem desabilitadas, não faz nada
    answersDisabled = true; //desabilita novas respostas para evitar múltiplos cliques
   const botaoclicado = event.target; //pega o botão que foi clicado
    if (answer.correct) {
       botaoclicado.classList.add("correct"); //adiciona a classe "correct" para estilizar o botão como correto
       currentScore++; //incrementa a pontuação
       score.textContent = currentScore; //atualiza a pontuação no HTML
    } else {
       botaoclicado.classList.add("incorrect"); //adiciona a classe "incorrect" para estilizar o botão como incorreto
      
    }
    setTimeout (() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    },100)//espera 1 segundo para mostrar a cor do botão antes de passar para a próxima pergunta ou mostrar o resultado final
    score.textContent = currentScore; //atualiza a pontuação no HTML
}
 function restartQuiz() { 
  
    answersDisabled = false; //reseta a variável para permitir que o usuário possa clicar nas respostas
    const question = questions[currentQuestionIndex]; //pega a pergunta atual do array usando o marcador de paginas
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active"); 


 }
 function showResult() {
    quizScreen.classList.remove("active"); //esconde a tela do quiz 
    resultScreen.classList.add("active"); //mostra a tela de resultado      
    
    finalScoreSpan.textContent = currentScore; //atualiza a pontuação final no HTML 
    maxScoreSpan.textContent = questions.length;  //atualiza a pontuação máxima no HTML  

    // Lógica para a mensagem personalizada
    if (currentScore >= 4) { 
        resultMessage.textContent = "Perfect! You are a Legend! 🏆";
    } else if (currentScore >= 2) {
        resultMessage.textContent = "Very well! Keep studying... 📚";
    } else {
        resultMessage.textContent = "Don't give up! Try again. 💪";
    }
}
