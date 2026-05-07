function gerarSenha(){

    let tamanho =
        parseInt(
            document.getElementById("tamanho").value
        );

    let base =
        document.getElementById("base").value;

    let letras =
        document.getElementById("letras").value;

    let numeros =
        document.getElementById("numeros").value;

    let simbolos =
        document.getElementById("simbolos").value;

    let resultado =
        document.getElementById("resultado");

    if(isNaN(tamanho) || tamanho <= 0){

        resultado.innerHTML =
            "Digite um tamanho válido";

        return;
    }

    if(base.length > tamanho){

        resultado.innerHTML =
            "A palavra base é maior que a senha";

        return;
    }

    let caracteres =
        letras + numeros + simbolos;

    if(caracteres === ""){

        resultado.innerHTML =
            "Digite caracteres permitidos";

        return;
    }

    let restante =
        tamanho - base.length;

    let senhaExtra = "";

    for(let i = 0; i < restante; i++){

        let aleatorio =
            Math.floor(
                Math.random() * caracteres.length
            );

        senhaExtra += caracteres[aleatorio];
    }

    let senha =
        base + senhaExtra;

    resultado.innerHTML = senha;
}

function copiarSenha(){

    let senha =
        document.getElementById("resultado").innerText;

    if(senha === ""){
        return;
    }

    navigator.clipboard.writeText(senha);

    alert("Senha copiada!");
}

if("serviceWorker" in navigator){

    window.addEventListener("load", () => {

        navigator.serviceWorker.register(
            "./service-worker.js"
        );

    });
}