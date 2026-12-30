// Cierra el menú en celular al elegir una sección
document.querySelectorAll('#menu a').forEach(enlace => {
  enlace.addEventListener('click', () => {
    const menu = bootstrap.Collapse.getInstance(document.getElementById('menu'));
    if (menu) menu.hide();
  });
});

// En celular, el emblema 3D va antes de los botones
const modelo = document.querySelector('.emblema3d');
const primerBoton = document.querySelector('.hero .btn');

if (modelo && primerBoton) {
  const marcador = document.createComment('lugar original del emblema');
  modelo.before(marcador);

  const celular = window.matchMedia('(max-width: 767px)');
  const acomodar = () => {
    if (celular.matches) primerBoton.before(modelo);
    else marcador.after(modelo);
  };

  celular.addEventListener('change', acomodar);
  acomodar();
}