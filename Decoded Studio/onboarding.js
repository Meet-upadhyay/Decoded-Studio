// onboarding.js

import { auth, db, getDoc, doc, setDoc } from "./firebase.js";
import { ref, getStorage, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const storage = getStorage();

// Guard: if no user, kick back to home
auth.onAuthStateChanged(user => {
  if (!user) window.location.href = "index.html";
});

const form = document.getElementById('onboardingForm');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const user = auth.currentUser;
  if (!user) return;

  const data = {
    displayName: form.displayName.value.trim(),
    businessName: form.businessName.value.trim(),
    industry: form.industry.value,
    gst: form.gst.value.trim(),
    website: form.website.value.trim(),
    products: form.products.value.trim(),
    createdAt: new Date().toISOString(),
    trialClaimed: true,
    activePlan: "launch",   // 30-day free Launch pack
    planExpiry: new Date(Date.now() + 30*24*60*60*1000).toISOString()
  };

  // Upload profile pic if chosen
  const file = form.profilePic.files[0];
  if (file) {
    const fileRef = ref(storage, `profiles/${user.uid}`);
    await uploadBytes(fileRef, file);
    data.photoURL = await getDownloadURL(fileRef);
  }

  await setDoc(doc(db, "users", user.uid), data, { merge: true });
  window.location.href = "choose-plan.html";
});