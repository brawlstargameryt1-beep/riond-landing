// Glitch en el título
const title = document.getElementById('title');
setInterval(()=>{
  title.style.textShadow = `
    ${Math.random()*8-4}px ${Math.random()*8-4}px #0ff,
    ${Math.random()*6-3}px ${Math.random()*6-3}px #f0f,
    ${Math.random()*4-2}px ${Math.random()*4-2}px #0ff
  `;
},120);