// Simple client-side behavior with WhatsApp integration
document.getElementById('year').textContent = new Date().getFullYear();

function handleForm(e){
  e.preventDefault();
  const f = e.target;
  const name = f.name.value;
  const origin = f.origin.value;
  const destination = f.destination.value;
  const phone = f.phone.value;

  // armar mensaje
  const msg = `Hola, quiero reservar un viaje:%0A` +
              `Nombre: ${name}%0A` +
              `Origen: ${origin}%0A` +
              `Destino: ${destination}%0A` +
              `Teléfono: ${phone}`;

  // abrir WhatsApp
  const url = `https://wa.me/524451143771?text=${msg}`;
  window.open(url, "_blank");
  
  f.reset();
}
