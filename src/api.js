// Promise ka use: ye fake "server" hai. Har function ek Promise return karta hai
// jo thodi der baad resolve (success) ya reject (error) hota hai.

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Login check  -> .then() / .catch() style mein use hoga
export function loginRequest(users, email, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const found = users.find(
        (u) => u.email === email.toLowerCase() && u.password === password
      );
      if (found) resolve(found);
      else reject(new Error("Invalid email or password."));
    }, 800);
  });
}

// Message bhejna -> async / await style mein use hoga
export async function sendMessage(message) {
  await wait(1000);
  const old = JSON.parse(localStorage.getItem("paynest_messages") || "[]");
  old.push({ ...message, date: new Date().toLocaleString() });
  localStorage.setItem("paynest_messages", JSON.stringify(old));
  return true;
}

// Tip of the day
const tips = [
  "Try the 50/30/20 rule: 50% needs, 30% wants, 20% savings.",
  "Wait 24 hours before buying anything you don't really need.",
  "Pay yourself first - move money to savings as soon as it arrives.",
  "Track every small expense. Chai + snacks add up fast!",
  "Set one small savings goal and finish it before starting another.",
];

export async function getTip() {
  await wait(600);
  return tips[new Date().getDate() % tips.length];
}
