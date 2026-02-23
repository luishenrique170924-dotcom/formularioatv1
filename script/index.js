function descontaco() {
    const idadede = document.getElementById('numero').value;
    const estado = document.getElementById('estado').value
    const alt = document.getElementById('alerta');

    if (idadede >= 60 || estado == "sim") {
        alt.innerText = "desconto liberado";
        alt.style.color = "green";
    } else {
        alt.innerText = "desconto nao liberado"
        alt.style.color = "red"
    }
   
}

function validar1() {
    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmarSenha").value;
    const msg1 = document.getElementById("mensagem1");

    if (senha.length > 8 && senha === confirmarSenha ) {
         
            msg1.innerText = "Login efetuado!";
            msg1.style.color = "green";
       
       
    } else {
        msg1.innerText =" senhas est incorreta ou com menos que 8 caracteres"
        msg1.style.color = "red";
        return;
    }

}

function descontaco() {
    const idadede = document.getElementById('numero').value;
    const estado = document.getElementById('estado').value
    const alt = document.getElementById('alerta');

    if (idadede >= 60 || estado == "sim") {
        alt.innerText = "desconto liberado";
        alt.style.color = "green";
    } else {
        alt.innerText = "desconto nao liberado"
        alt.style.color = "red"
    }
    
}

function bouncer(){

    const nome = document.getElementById('name').value;
    const nume = document.getElementById('num').value;
    const pal = document.getElementById('palavra')

    if (nome === "") {
        pal.innerText = "Erro, o nome nao pode estar vazio";
        pal.style.color = "red";
    }
    if (nume < 0) {
        pal.innerText = "Erro, a idade nao pode ser negativa";
        pal.style.color = "red"
    }

}