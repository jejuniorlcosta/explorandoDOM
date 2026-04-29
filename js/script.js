//obter as referencias dos botões - tag <p>
let botao_aluno = document.getElementById("botao_aluno");
let botao_professor = document.getElementById("botao_professor");

//Obter as referencias do conteudos - divs
let conteudo_aluno = document.getElementById("conteudo_aluno");
let conteudo_professor = document.getElementById("conteudo_professor");

//Inicializa a tela com as divs ocultas
conteudo_aluno.style.display="none";
conteudo_professor.style.display="none";

//Adicionar o evento click aos botões
botao_aluno.addEventListener('click', mostrarAluno);
botao_professor.addEventListener('click', mostrarProfessor);

function mostrarAluno(){
    conteudo_aluno.style.display = "";
    conteudo_professor.style.display="none";
}

function mostrarProfessor(){
    conteudo_professor.style.display = "";
    conteudo_aluno.style.display="none";
}

//Obter referencia dos botões de criar aluno e professor
let botao_criar_aluno = document.getElementById("botao_criar_aluno");
let botao_criar_professor = document.getElementById("botao_criar_professor");

//Adicionar evento click ao botões
botao_criar_aluno.addEventListener('click', criarAluno);
botao_criar_professor.addEventListener('click', criarProfessor);

function criarAluno(){
    let nome = prompt('Digite o nome do aluno');

    let aluno = document.createElement('p');
    let texto = document.createTextNode(`Aluno: ${nome}`);
    aluno.appendChild(texto);

    //Parametros do insertBefore
    //Aluno - elemento novo a ser inserido a div
    //botao_criar_aluno - o elemento antes do qual será inserido
    conteudo_aluno.insertBefore(aluno,botao_criar_aluno);    
}

function criarProfessor(){
    let nome = prompt('Digite o nome do professor');
}