document.addEventListener('DOMContentLoaded', () => {
  const formContacto = document.getElementById('formContacto');
  const nombreInput = document.getElementById('nombre');
  const correoInput = document.getElementById('correo');
  const mensajeInput = document.getElementById('mensaje');
  const alertaFormulario = document.getElementById('alertaFormulario');
  const textoAlerta = document.getElementById('textoAlerta');

  // Expresión regular para validar formato de correo
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Validación en tiempo real al escribir
  nombreInput.addEventListener('input', () => validarCampo(nombreInput, nombreInput.value.trim().length >= 3));
  correoInput.addEventListener('input', () => validarCampo(correoInput, emailRegex.test(correoInput.value.trim())));
  mensajeInput.addEventListener('input', () => validarCampo(mensajeInput, mensajeInput.value.trim().length >= 10));

  function validarCampo(input, condicion) {
    if (condicion) {
      input.classList.remove('is-invalid');
      input.classList.add('is-valid');
      return true;
    } else {
      input.classList.remove('is-valid');
      input.classList.add('is-invalid');
      return false;
    }
  }

  // Manejo del envío del formulario
  formContacto.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const esNombreValido = validarCampo(nombreInput, nombreInput.value.trim().length >= 3);
    const esCorreoValido = validarCampo(correoInput, emailRegex.test(correoInput.value.trim()));
    const esMensajeValido = validarCampo(mensajeInput, mensajeInput.value.trim().length >= 10);

    if (esNombreValido && esCorreoValido && esMensajeValido) {
      const nombreUsuario = nombreInput.value.trim();
      textoAlerta.textContent = `¡Gracias, ${nombreUsuario}! Tu mensaje fue validado y enviado correctamente.`;
      alertaFormulario.classList.remove('d-none');

      // Limpiar formulario y estados visuales
      formContacto.reset();
      [nombreInput, correoInput, mensajeInput].forEach(campo => {
        campo.classList.remove('is-valid', 'is-invalid');
      });

      // Ocultar mensaje de éxito después de 5 segundos
      setTimeout(() => {
        alertaFormulario.classList.add('d-none');
      }, 5000);
    }
  });

  // Cerrar menú móvil automáticamente al hacer clic en un enlace
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const menuCollapse = document.getElementById('menuNavegacion');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (menuCollapse.classList.contains('show')) {
        new bootstrap.Collapse(menuCollapse).hide();
      }
    });
  });
});