// ===== RELÓGIO DIGITAL =====
function atualizarHora() {
  const agora = new Date()
  const horas = agora.getHours().toString().padStart(2, '0')
  const minutos = agora.getMinutes().toString().padStart(2, '0')
  const segundos = agora.getSeconds().toString().padStart(2, '0')
  document.getElementById('hora').textContent = `${horas}:${minutos}:${segundos}`
}
setInterval(atualizarHora, 1000)
atualizarHora()

// ===== TO-DO LIST =====
const input = document.getElementById('inputTarefa')
const btnAdd = document.getElementById('btnAdd')
const lista = document.getElementById('itens')

btnAdd.addEventListener('click', adicionarTarefa)
input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') adicionarTarefa()
})

function adicionarTarefa() {
  const texto = input.value.trim()
  if (texto === '') return

  const li = document.createElement('li')
  li.textContent = texto

  const btnDel = document.createElement('button')
  btnDel.textContent = '✖'
  btnDel.onclick = () => li.remove()

  li.appendChild(btnDel)
  lista.appendChild(li)
  input.value = ''
}

// ===== BOTÃO MÁGICO =====
const texto = document.getElementById('texto')
const btnMagico = document.getElementById('btnMagico')

btnMagico.addEventListener('click', () => {
  const cores = ['#ff4b2b', '#2575fc', '#00c851', '#f9ca24']
  const emojis = ['😎', '🚀', '🎉', '🔥', '💫']
  const cor = cores[Math.floor(Math.random() * cores.length)]
  const emoji = emojis[Math.floor(Math.random() * emojis.length)]
  
  texto.style.color = cor
  texto.textContent = `Texto e cor alterados! ${emoji}`
})