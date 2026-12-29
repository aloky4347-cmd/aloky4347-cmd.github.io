import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getFirestore, collection, getDocs, addDoc, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const app = initializeApp({
  apiKey: "AIzaSyCUwNbeSZdF6UFxOPr6qiZ0hzdUEveQe08",
  authDomain: "mohalla-mobile.firebaseapp.com",
  projectId: "mohalla-mobile",
  appId: "1:241916924316:web:11697ee066c43b3cfdb859"
});
const WHATSAPP = "919260925610";
const db = getFirestore(app);
const auth = getAuth(app);
const $ = id => document.getElementById(id);
let phones = [];
let isAdmin = false;

function showPhones() {
  const word = $("search").value.toLowerCase();
  const found = phones.filter(p => p.name.toLowerCase().includes(word));
  $("list").innerHTML = found.map(p => `
    <div class="card">
      <h2>${p.name}</h2>
      <p>Haalat: ${p.condition}</p>
      <p class="price">₹${p.price}</p>
      <a href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Mujhe " + p.name + " chahiye")}">WhatsApp par order karein</a>
      ${isAdmin ? `<button data-id="${p.id}">Bik gaya (hatao)</button>` : ""}
    </div>`).join("") || "<p>Abhi koi phone nahi hai.</p>";
}

async function loadPhones() {
  try {
    const result = await getDocs(collection(db, "phones"));
    phones = result.docs.map(d => ({ id: d.id, ...d.data() }));
    showPhones();
  } catch (error) {
    $("list").textContent = "Error: " + error.message;
  }
}

$("search").oninput = showPhones;
$("adminBtn").onclick = () => $("loginForm").hidden = !$("loginForm").hidden;
$("logout").onclick = () => signOut(auth);

$("loginForm").onsubmit = async e => {
  e.preventDefault();
  try {
    await signInWithEmailAndPassword(auth, $("email").value.trim(), $("password").value);
  } catch (error) {
    alert("Login nahi hua: " + error.message);
  }
};

$("addForm").onsubmit = async e => {
  e.preventDefault();
  try {
    await addDoc(collection(db, "phones"), {
      name: $("name").value.trim(),
      condition: $("condition").value.trim(),
      price: Number($("price").value)
    });
    $("addForm").reset();
    loadPhones();
  } catch (error) {
    alert("Phone nahi juda: " + error.message);
  }
};

$("list").onclick = async e => {
  const id = e.target.dataset.id;
  if (!id || !confirm("Yeh phone hatana hai?")) return;
  try {
    await deleteDoc(doc(db, "phones", id));
    loadPhones();
  } catch (error) {
    alert("Nahi hata: " + error.message);
  }
};

onAuthStateChanged(auth, user => {
  isAdmin = !!user;
  $("addForm").hidden = !user;
  $("adminBtn").hidden = !!user;
  if (user) $("loginForm").hidden = true;
  showPhones();
});

loadPhones();
