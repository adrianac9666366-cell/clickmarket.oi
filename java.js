const imagenes = document.querySelectorAll('.o');
const visor = document.getElementById('visor');
const grande = document.getElementById('grande');

imagenes.forEach(img => {

    img.onclick = function() {
        visor.style.display = 'flex';
        grande.src = this.src;
    }
});

visor.onclick = function() {
    visor.style.display = 'none';
}

function abrir(nombre, precio, imagen) {

    productoActual = nombre;
    precioActual = precio;
    imagenActual = imagen;

document.getElementById('popup').style.display = 'flex';
document.getElementById('nombre').textContent = nombre;
document.getElementById('precio').textContent = precio;
document.getElementById('imagen').src = imagen;
}

function cerrar() {
    document.getElementById('popup').style.display = 'none';
}

function pagoQR() {

document.getElementById('popupQR').style.display = 'flex';
}
function cerrarQr() {

document.getElementById('popupQR').style.display = 'none';
}

function enviarComprobante() {

    let numero = "59174861881";

    let asunto = "Comprobante de pago";

    let mensaje =" Nuevo pedido\n" + "producto: " + productoActual + "\n" + "imagen: " + imagenActual + "\n" + "precio: " + precioActual + "\n" + "Comprobante enviado (verificar manualmente)" + "\n" + "Hola, ya he realizado el pago. Aqui esta el comprobante.";

    let url = "https://api.whatsapp.com/send?phone=" + numero + "&text=" + encodeURIComponent(mensaje);

    window.open(url , "_blank");
}

function toggleMenu() {

document.getElementById('menu').classList.toggle('active');

}

