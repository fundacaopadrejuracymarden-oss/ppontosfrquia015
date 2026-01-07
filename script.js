setInterval(()=>{
document.getElementById("datetime").innerText =
new Date().toLocaleString("pt-BR")
},1000)

function registrar(tipo){
const sel = funcionario.value
if(!sel){
msg.innerText = "Selecione o funcionário."
return
}
const [nome,matricula,cargo] = sel.split("|")
const dados = JSON.parse(localStorage.getItem("pontos")||"[]")
const agora = new Date()
dados.push({
nome,
matricula,
cargo,
data:agora.toLocaleDateString("pt-BR"),
hora:agora.toLocaleTimeString("pt-BR"),
tipo,
obs:obs.value
})
localStorage.setItem("pontos", JSON.stringify(dados))
msg.innerText = tipo + " registrada para " + nome
obs.value=""
}