function calcularNota() {
    let nome = document.getElementById("nome").value;
    let nota1 = Number(document.getElementById("nota1").value);
    let nota2 = Number(document.getElementById("nota2").value);
    let nota3 = Number(document.getElementById("nota3").value);
    let media = (nota1 + nota2 + nota3) / 3;

    let situacao = "";
    if (media >= 7) {
        situacao = "aprovado";
    } else if (media >= 5) {
        situacao = "recuperação"
    } else {
        situacao = "reprovado";
    }
    document.getElementById("resultado").innerText =
    nome + " | media: " +media.toFixed(1) + " | situação: " + situacao;
}