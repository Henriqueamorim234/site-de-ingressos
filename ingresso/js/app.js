let pista = document.getElementById('qtd-pista');
let superior = document.getElementById('qtd-superior');
let inferior = document.getElementById('qtd-inferior');

function comprar(){
    let produtoSelecionado = document.getElementById('tipo-ingresso').value;
    let quantidade = document.getElementById('qtd').value;
    let quatidadeProduto = document.getElementById(`qtd-${produtoSelecionado}`).textContent;
    if(quantidade > quatidadeProduto){
        alert('Quantidade solicitada excede o estoque disponível.');
        return;
    }else if(quantidade <= quatidadeProduto){
        let novaQuantidade = quatidadeProduto - quantidade;
        document.getElementById(`qtd-${produtoSelecionado}`).textContent = novaQuantidade;
    }
}

