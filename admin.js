function login(){
if(admMat.value==="admin" && admSenha.value==="1234"){
login.style.display="none"
painel.style.display="block"
carregar()
}else{
alert("Acesso negado")
}
}
function carregar(){
const dados = JSON.parse(localStorage.getItem("pontos")||"[]")
tabela.innerHTML=""
dados.forEach(d=>{
tabela.innerHTML += `<tr>
<td>${d.nome}</td>
<td>${d.matricula}</td>
<td>${d.cargo}</td>
<td>${d.data}</td>
<td>${d.hora}</td>
<td>${d.tipo}</td>
<td>${d.obs}</td>
</tr>`
})
}