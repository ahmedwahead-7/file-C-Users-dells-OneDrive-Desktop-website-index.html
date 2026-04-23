const MODEL_DATA = [
  { id: 1, name: "Falcon X", type: "SUV", fuel: "Hybrid", hp: 320, range: 780, price: 38900, img: "https://images.unsplash.com/photo-1549924231-f129b911e442?q=80&w=1200&auto=format&fit=crop" },
  { id: 2, name: "Urban E2", type: "Sedan", fuel: "Electric", hp: 280, range: 520, price: 42900, img: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=1200&auto=format&fit=crop" },
  { id: 3, name: "Terra GT", type: "SUV", fuel: "Petrol", hp: 410, range: 640, price: 50900, img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1200&auto=format&fit=crop" },
  { id: 4, name: "City One", type: "Hatchback", fuel: "Hybrid", hp: 170, range: 670, price: 23900, img: "https://images.unsplash.com/photo-1617814076668-8dfcb0f8e2f6?q=80&w=1200&auto=format&fit=crop" },
  { id: 5, name: "Racer S", type: "Sport", fuel: "Electric", hp: 540, range: 460, price: 74900, img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop" },
  { id: 6, name: "Cargo Pro", type: "Pickup", fuel: "Diesel", hp: 250, range: 900, price: 35900, img: "https://images.unsplash.com/photo-1590362891991-f776e747a588?q=80&w=1200&auto=format&fit=crop" }
];

function applySavedPreferences() {
  const theme = localStorage.getItem("theme") || "light";
  const layout = localStorage.getItem("layout") || "default";
  document.documentElement.setAttribute("data-theme", theme);
  document.body.classList.toggle("layout-showcase", layout === "showcase");
}

function setupGlobalControls() {
  const themeBtn = document.getElementById("themeToggle");
  const layoutBtn = document.getElementById("layoutToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      themeBtn.textContent = next === "light" ? "🌙 الوضع الداكن" : "☀️ الوضع الفاتح";
    });
    const current = document.documentElement.getAttribute("data-theme") || "light";
    themeBtn.textContent = current === "light" ? "🌙 الوضع الداكن" : "☀️ الوضع الفاتح";
  }
  if (layoutBtn) {
    layoutBtn.addEventListener("click", () => {
      const enabled = document.body.classList.toggle("layout-showcase");
      localStorage.setItem("layout", enabled ? "showcase" : "default");
      layoutBtn.textContent = enabled ? "↩️ تخطيط افتراضي" : "🧩 تخطيط عرض";
    });
    const showcase = localStorage.getItem("layout") === "showcase";
    layoutBtn.textContent = showcase ? "↩️ تخطيط افتراضي" : "🧩 تخطيط عرض";
  }
}

function getModels() {
  const extra = JSON.parse(localStorage.getItem("customModels") || "[]");
  return [...MODEL_DATA, ...extra];
}

function validateDriveForm(form) {
  const name = form.querySelector("[name='fullName']").value.trim();
  const phone = form.querySelector("[name='phone']").value.trim();
  const email = form.querySelector("[name='email']").value.trim();
  const model = form.querySelector("[name='model']").value.trim();
  const date = form.querySelector("[name='date']").value.trim();

  const errors = [];
  if (name.length < 4 || !/^[\p{L} ]+$/u.test(name)) errors.push("الاسم يجب أن يكون 4 أحرف على الأقل وبدون أرقام.");
  if (!/^\+?[0-9]{10,15}$/.test(phone)) errors.push("رقم الهاتف يجب أن يكون بين 10 و15 رقم.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.push("البريد الإلكتروني غير صحيح.");
  if (!model) errors.push("اختر موديل السيارة.");
  if (!date) errors.push("اختر تاريخ التجربة.");
  return errors;
}

applySavedPreferences();
window.addEventListener("DOMContentLoaded", setupGlobalControls);
