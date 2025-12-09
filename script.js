const RESPOSTA_INICIAL="r";
const RESPOSTA_DATA="10/06/2025";
let telaAtual=1;
function login(){
    const u=document.getElementById("loginUser").value.trim().toLowerCase();
    const p=document.getElementById("loginPass").value.trim();
    if(u===RESPOSTA_INICIAL && p===RESPOSTA_DATA){
        document.getElementById("login-screen").classList.add("hidden");
        document.getElementById("app-screen").classList.remove("hidden");
        mostrarTela(1);
    } else {
        document.getElementById("msgErro").textContent="Acho que só quem vive isso comigo sabe a resposta certa 💔";
    }
}
function mostrarTela(n){
    document.querySelectorAll(".tela").forEach(t=>t.classList.remove("ativa"));
    document.getElementById("tela"+n).classList.add("ativa");
    telaAtual=n;
}
function proximaTela(){mostrarTela(telaAtual+1);}
let fotos=["fotos/foto1.jpg","fotos/foto2.jpg","fotos/foto3.jpg","fotos/foto4.jpg","fotos/foto5.jpg"];
let idx=0;
setInterval(()=>{const img=document.getElementById("fotoSlide");if(!img)return;idx=(idx+1)%fotos.length;img.src=fotos[idx];},10000);
function respostaSim(){document.getElementById("respostaTexto").textContent="Eu sabia! Você é tudo pra mim 🥹❤️";}
function respostaNao(){document.getElementById("respostaTexto").textContent="Resposta inválida 😡";}