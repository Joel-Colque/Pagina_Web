//CARRITO
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ACTUALIZAR CONTADOR
function updateCartCount() {
    const contador = document.getElementById("cart-count");
    if (contador) { // <--- El escudo
        contador.textContent = cart.length;
    }
}//

// AGREGAR PRODUCTO
function addToCart(nombre, precio) {
    cart.push({ nombre, precio });

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// CARGAR AL INICIAR
document.addEventListener("DOMContentLoaded", updateCartCount);

function toggleCart() {
    const panel = document.getElementById("cart-panel");

    if (panel.style.right === "0px") {
        panel.style.right = "-300px";
    } else {
        panel.style.right = "0px";
        renderCart();
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

function clearCart() {
    cart = [];
    localStorage.removeItem("cart");
    updateCartCount();
    renderCart();
}

function renderCart() {
    const container = document.getElementById("cart-items");

    if (cart.length === 0) {
        container.innerHTML = "<p>Carrito vacío</p>";
        return;
    }

    let html = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.precio;

        html += `
            <div>
                ${item.nombre} - S/.${item.precio}
                <button onclick="removeFromCart(${index})">❌</button>
            </div>
        `;
    });

    html += `<p><strong>Total: S/.${total}</strong></p>`;
    html += `<button onclick="clearCart()">Vaciar</button>`;

    container.innerHTML = html;
}

// BUSCADOR (MODIFICADO)
const searchInput = document.querySelector(".buscador input");

// El 'if' asegura que este código solo corra si el buscador existe en el HTML
if (searchInput) {
    searchInput.addEventListener("keyup", function() {
        const filtro = searchInput.value.toLowerCase();
        const cards = document.querySelectorAll(".card");

        cards.forEach(card => {
            const texto = card.textContent.toLowerCase();
            if (texto.includes(filtro)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
}

//LOGIN (MODIFICADO)
const userBtn = document.querySelector(".user-btn");

if (userBtn) {
    userBtn.addEventListener("click", () => {
        let nombre = prompt("Ingrese su nombre:");

        if (nombre) {
            alert("Bienvenido, " + nombre);
        }
    });
}

// Validacion unificada
function attachFormValidation(formId) {
    const form = document.getElementById(formId);
    
    if (form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault();
            validarFormulario(this);
        });
    }
}

// Adjuntamos validación a ambos formularios
attachFormValidation("formContacto");
attachFormValidation("formContacto1");

// --- FUNCIÓN ÚNICA DE VALIDACIÓN ---
function validarFormulario(formulario) {
    const inputs = formulario.querySelectorAll("input, textarea");
    const submitBtn = formulario.querySelector("button[type='submit']");
    let valido = true;

    // Deshabilitar botón para prevenir múltiples envíos
    if (submitBtn) submitBtn.disabled = true;

    inputs.forEach(input => {
        if (!input) return; // ← Verifica que input exista
        if (input.type === "submit" || input.type === "button") return;

        if (input.value.trim() === "") {
            valido = false;
            if (input.style) { // ← Verifica que style exista
                input.style.border = "2px solid red";
            }
        } else {
            if (input.style) { // ← Verifica que style exista
                input.style.border = "1px solid #ccc";
            }
        }
    });

    if (valido) {
        alert("Mensaje enviado correctamente ✅");
        formulario.reset();
        // Rehabilitar botón después de reset
        if (submitBtn) submitBtn.disabled = false;
    } else {
        alert("Por favor complete todos los campos ❌");
        // Rehabilitar botón si no es válido
        if (submitBtn) submitBtn.disabled = false;
    }
}

//NAVBAR EFECTO SCROLL
window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");

    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.background = "#0a1f44";
        } else {
            navbar.style.background = "#142b5c";
        }
    }
});

function filterCards(btn, category) {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".card").forEach(card => {
        if (category === "all") {
            card.style.display = "";
        } else if (category === "oferta") {
            const badge = card.querySelector(".card-badge");
            card.style.display = (badge && badge.classList.contains("oferta")) ? "" : "none";
        } else {
            card.style.display = card.dataset.category === category ? "" : "none";
        }
    });
}
function nextImage(btn) {
    let slider = btn.parentElement;
    let images = slider.querySelectorAll("img");
    let current = 0;

    images.forEach((img, i) => {
        if (img.classList.contains("active")) {
            current = i;
            img.classList.remove("active");
        }
    });

    let next = (current + 1) % images.length;
    images[next].classList.add("active");
}

function prevImage(btn) {
    let slider = btn.parentElement;
    let images = slider.querySelectorAll("img");
    let current = 0;

    images.forEach((img, i) => {
        if (img.classList.contains("active")) {
            current = i;
            img.classList.remove("active");
        }
    });

    let prev = (current - 1 + images.length) % images.length;
    images[prev].classList.add("active");
}

function changeImage(btn, index) {
    let card = btn.closest('.card');
    let slider = card.querySelector('.slider');
    let images = slider.querySelectorAll("img");
    let colorButtons = card.querySelectorAll(".color-btn");

    images.forEach(img => img.classList.remove("active"));
    colorButtons.forEach(button => button.classList.remove("active"));

    images[index].classList.add("active");
    btn.classList.add("active");
}

function moveSlide(button, direction) {
  const slider = button.closest(".slider");
  const images = slider.querySelectorAll("img");

  let currentIndex = 0;

  images.forEach((img, i) => {
    if (img.classList.contains("active")) {
      currentIndex = i;
    }
  });

  images[currentIndex].classList.remove("active");

  let newIndex = currentIndex + direction;

  if (newIndex < 0) newIndex = images.length - 1;
  if (newIndex >= images.length) newIndex = 0;

  images[newIndex].classList.add("active");
}