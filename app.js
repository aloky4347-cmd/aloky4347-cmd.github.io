
const WHATSAPP = "919260925610";

// Apne phones yahan likhein
const phones = [
  { name: "Redmi Note 12", condition: "Bahut achchhi", price: 8500 },
  { name: "Samsung M33", condition: "Halke scratch", price: 9800 },
  { name: "Realme C55", condition: "Achchhi", price: 6500 }
];

const list = document.getElementById("list");
const search = document.getElementById("search");

function showPhones() {
  const word = search.value.toLowerCase();
  list.innerHTML = "";
  phones
    .filter(p => p.name.toLowerCase().includes(word))
    .forEach(p => {
      const message = encodeURIComponent("Mujhe " + p.name + " chahiye");
      list.innerHTML += `
        <div class="card">
          <h2>${p.name}</h2>
          <p>Haalat: ${p.condition}</p>
          <p class="price">₹${p.price}</p>
          <a href="https://wa.me/${WHATSAPP}?text=${message}">WhatsApp par order karein</a>
        </div>`;
    });
}

search.addEventListener("input", showPhones);
showPhones();
