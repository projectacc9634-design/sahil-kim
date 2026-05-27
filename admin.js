import { initializeApp } from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  onAuthStateChanged
} from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  getFirestore,
  collection,
  addDoc
} from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {

  apiKey: "YOUR_API_KEY",

  authDomain: "YOUR_AUTH_DOMAIN",

  projectId: "YOUR_PROJECT_ID",

  storageBucket: "YOUR_STORAGE_BUCKET",

  messagingSenderId: "YOUR_SENDER_ID",

  appId: "YOUR_APP_ID"

};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

const auth = getAuth(app);

// ================= ADMIN PROTECTION =================

onAuthStateChanged(auth, (user) => {

  if (!user) {

    window.location.href = "login.html";

  }

});

// ================= ADD PRODUCT =================

async function addProduct() {

  const name =
    document.getElementById("name").value;

  const price =
    document.getElementById("price").value;

  const image =
    document.getElementById("image").value;

  const category =
    document.getElementById("category").value;

  try {

    await addDoc(collection(db, "products"), {

      name,
      price,
      image,
      category,
      rating: 5

    });

    alert("Product Added!");

  } catch (error) {

    console.error(error);

  }

}

window.addProduct = addProduct;