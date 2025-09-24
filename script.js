document.addEventListener("DOMContentLoaded", () => {
    const titulo = document.getElementById("titulo");
    const subtitulo = document.getElementById("subtitulo");
  
    const texto = "Bienvenidos a OdontoMart";
  
    [...texto].forEach((letra, i) => {
      if (letra === " ") {
        
        titulo.appendChild(document.createTextNode(" "));
      } else {
        const span = document.createElement("span");
        span.textContent = letra;
        span.classList.add("letra");
        span.style.animationDelay = `${i * 0.1}s`;
        titulo.appendChild(span);
      }
    });
  
    
    const delayTotal = texto.length * 100 + 1000; 
    setTimeout(() => {
      subtitulo.classList.add("mostrar");
    }, delayTotal);
  });


  