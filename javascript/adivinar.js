// Estado del juego
let elementoActual = null;

// Función para obtener un elemento aleatorio
function getRandomElement() {
  const randomIndex = Math.floor(Math.random() * elementos.length);
  return elementos[randomIndex];
}

// Función para seleccionar un nuevo elemento
function selectElement() {
  elementoActual = getRandomElement();
  
  // Mostrar nombre del elemento
  document.getElementById("nombre-elemento-mostrar").textContent = elementoActual.nombre;
  
  // Limpiar campos
  document.getElementById("simbolo-elemento").value = "";
  document.getElementById("tipo-valencia").value = "";
  
  // Limpiar checkboxes de valencias
  const valenciasCheckboxes = document.querySelectorAll('input[name="valencias"]');
  valenciasCheckboxes.forEach(checkbox => {
    checkbox.checked = false;
  });
  
  // Ocultar resultado anterior
  const resultado = document.getElementById("resultado");
  resultado.style.display = "none";
  resultado.className = "resultado";
  
  // Mostrar el formulario
  document.getElementById("contenedor-ejercicio").style.display = "block";
  
  console.log("Elemento seleccionado:", elementoActual);
}

// Función para verificar la respuesta
function verificarRespuesta() {
  const simboloIngresado = document.getElementById("simbolo-elemento").value.trim();
  const tipoValenciaSeleccionado = document.getElementById("tipo-valencia").value;
  
  // Obtener valencias seleccionadas
  const valenciasSeleccionadas = [];
  const valenciasCheckboxes = document.querySelectorAll('input[name="valencias"]:checked');
  valenciasCheckboxes.forEach(checkbox => {
    valenciasSeleccionadas.push(checkbox.value);
  });
  
  // Verificar símbolo (sin distinguir mayúsculas/minúsculas)
  const simboloCorrecto = simboloIngresado.toLowerCase() === elementoActual.simbolo.toLowerCase();
  
  // Verificar tipo de valencia
  const tipoValenciaCorrecto = tipoValenciaSeleccionado === elementoActual.tipoValencia;
  
  // Verificar valencias
  let valenciaCorrecta = false;
  if (elementoActual.tipoValencia === "fija") {
    // Para valencia fija, debe seleccionar exactamente una valencia correcta
    valenciaCorrecta = valenciasSeleccionadas.length === 1 && 
                      elementoActual.valencia.includes(valenciasSeleccionadas[0]);
  } else {
    // Para valencia variable, debe seleccionar todas las valencias correctas
    valenciaCorrecta = valenciasSeleccionadas.length === elementoActual.valencia.length &&
                      valenciasSeleccionadas.every(v => elementoActual.valencia.includes(v)) &&
                      elementoActual.valencia.every(v => valenciasSeleccionadas.includes(v));
  }
  
  // Mostrar resultado
  const resultado = document.getElementById("resultado");
  resultado.style.display = "block";
  
  if (simboloCorrecto && tipoValenciaCorrecto && valenciaCorrecta) {
    resultado.innerHTML = `
      <div class="respuesta-correcta">
        <h3>¡Correcto! 🎉</h3>
        <p><strong>Elemento:</strong> ${elementoActual.nombre}</p>
        <p><strong>Símbolo:</strong> ${elementoActual.simbolo}</p>
        <p><strong>Tipo de valencia:</strong> ${elementoActual.tipoValencia}</p>
        <p><strong>Valencia(s):</strong> ${elementoActual.valencia.join(", ")}</p>
      </div>
    `;
    resultado.className = "resultado correcto";
  } else {
    let errores = [];
    
    if (!simboloCorrecto) {
      errores.push(`Símbolo incorrecto. El correcto es: <strong>${elementoActual.simbolo}</strong>`);
    }
    
    if (!tipoValenciaCorrecto) {
      errores.push(`Tipo de valencia incorrecto. El correcto es: <strong>${elementoActual.tipoValencia}</strong>`);
    }
    
    if (!valenciaCorrecta) {
      errores.push(`Valencia(s) incorrecta(s). La(s) correcta(s): <strong>${elementoActual.valencia.join(", ")}</strong>`);
    }
    
    resultado.innerHTML = `
      <div class="respuesta-incorrecta">
        <h3>Incorrecto ❌</h3>
        <div class="errores">
          ${errores.map(error => `<p>• ${error}</p>`).join("")}
        </div>
        <div class="respuesta-correcta-info">
          <h4>Respuesta correcta:</h4>
          <p><strong>Elemento:</strong> ${elementoActual.nombre}</p>
          <p><strong>Símbolo:</strong> ${elementoActual.simbolo}</p>
          <p><strong>Tipo de valencia:</strong> ${elementoActual.tipoValencia}</p>
          <p><strong>Valencia(s):</strong> ${elementoActual.valencia.join(", ")}</p>
        </div>
      </div>
    `;
    resultado.className = "resultado incorrecto";
  }
  
  // Scroll suave hacia el resultado
  resultado.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Función para manejar cambios en el tipo de valencia
function manejarCambioTipoValencia() {
  const tipoValencia = document.getElementById("tipo-valencia").value;
  const instrucciones = document.getElementById("instrucciones-valencia");
  
  if (tipoValencia === "fija") {
    instrucciones.textContent = "Selecciona UNA valencia:";
    instrucciones.style.color = "#00d4ff";
  } else if (tipoValencia === "variable") {
    instrucciones.textContent = "Selecciona TODAS las valencias del elemento:";
    instrucciones.style.color = "#ff0066";
  } else {
    instrucciones.textContent = "Selecciona las valencias del elemento:";
    instrucciones.style.color = "#ffffff";
  }
}

// Event listeners
document.addEventListener("DOMContentLoaded", function() {
  // Botón para nuevo elemento
  document.getElementById("nuevo-elemento").addEventListener("click", selectElement);
  
  // Botón para verificar respuesta
  document.getElementById("verificar").addEventListener("click", verificarRespuesta);
  
  // Cambio en tipo de valencia
  document.getElementById("tipo-valencia").addEventListener("change", manejarCambioTipoValencia);
  
  // Enter en el campo de símbolo
  document.getElementById("simbolo-elemento").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
      verificarRespuesta();
    }
  });
  
  // Seleccionar primer elemento al cargar la página
  selectElement();
});

// Función de utilidad para obtener elemento por símbolo (para depuración)
function getElementBySymbol(symbol) {
  return elementos.find(elemento => elemento.simbolo === symbol);
}