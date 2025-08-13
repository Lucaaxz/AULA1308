const tarefaInput = document.getElementById('tarefaInput');
const btn_adicionar = document.getElementById('btn_adicionar');
const btn_limpar = document.getElementById('btn_limpar');
const lista = document.getElementById('lista');


//*função adicionar tarefa*\\

function adicionarTarefa(){
    const texto = tarefaInput.value.trim();

    //verificando se o campo esta vazio
    if (texto === ''){
        alert('Digite uma Tarefa!')
        return;
    }


    //criar um novo item
    const li = document.createElement('li');

    //cria um Span para armazenar o texto no app
    const span = document.createElement('Span');
    span.textContent = texto;

    //evento para marcar e desmarcar como concluido
    span.addEventListener('click', function(){
        span.classList.toggle('concluida')
    });

    // botão de editar
    const btn_editar = document.createElement('button');
    btn_editar.textContent = '✏️';
    btn_editar.style.marginRight = '6px';

    btn_editar.addEventListener('click', function() {
        // Cria um input para edição
        const inputEdit = document.createElement('input');
        inputEdit.type = 'text';
        inputEdit.value = span.textContent;
        inputEdit.style.flex = '1';
        li.replaceChild(inputEdit, span);
        inputEdit.focus();

        // Salva ao pressionar Enter ou perder o foco
        function salvarEdicao() {
            span.textContent = inputEdit.value.trim() || texto;
            li.replaceChild(span, inputEdit);
        }
        inputEdit.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') salvarEdicao();
        });
        inputEdit.addEventListener('blur', salvarEdicao);
    });

    const btn_remover = document.createElement('button');
    btn_remover.textContent = '❌';

    //criar evento de remover uma tarefa
    btn_remover.addEventListener('click', function(){
        lista.removeChild(li)
    });

    //adicionar o texto e os botões dentro da li
    li.appendChild(span);
    li.appendChild(btn_editar);
    li.appendChild(btn_remover);

    //adicionar os elementos dentro da lista
    lista.appendChild(li)

    //limpa e foca o campo input
    tarefaInput.value = '';
    tarefaInput.focus();


}

//*evento do botão de adicionar*\\
btn_adicionar.addEventListener('click', adicionarTarefa);


//*evento para adicionar tarefa com o ENTER*\\
tarefaInput.addEventListener('keydown', function(event){
    if (event.key === 'Enter'){
        adicionarTarefa();
    }
});


//*evente de limpar lista*\\
btn_limpar.addEventListener('click', function(){
    lista.innerHTML = ''; //remover todos os itens
});