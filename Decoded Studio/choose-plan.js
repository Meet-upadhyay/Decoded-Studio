// choose-plan.js
import { auth, db } from "./firebase.js";
import { doc, updateDoc, Timestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Guard: if no user, kick home
auth.onAuthStateChanged(user => {
  if (!user) window.location.href = "index.html";
});

const buttons = document.querySelectorAll('button[data-plan]');
buttons.forEach(btn => {
  btn.addEventListener('click', async () => {
    const plan = btn.dataset.plan; // scale / grow / custom
    const user = auth.currentUser;
    if (!user) return;

    // For demo we skip real payment and just mark the plan
    // In production you would redirect to payment gateway here
    const planExpiry = new Date(Date.now() + 30*24*60*60*1000).toISOString(); // 30 days

    await updateDoc(doc(db, "users", user.uid), {
      activePlan: plan,
      planExpiry: planExpiry,
      trialClaimed: true
    });

    // Redirect to dashboard
    window.location.href = "dashboard.html";
  });
});