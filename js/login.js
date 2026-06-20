/* ============================================
   ClinicOS Login Page Logic
   ============================================ */

const translations = {
  ar: {
    dir: "rtl",
    brandSub: "منصة إدارة العيادات",
    leftHeadline: "أدِر عيادتك بذكاء،<br>وليس بجهد أكثر.",
    leftSub: "منصة متكاملة لإدارة العيادات والمراكز الطبية في مصر ودول الخليج العربي.",
    features: ["إدارة متعددة الفروع", "جدولة المواعيد الذكية", "سجلات المرضى والتاريخ الطبي", "لوحة مالية وإصدار الفواتير", "تذكيرات واتساب ورسائل SMS"],
    leftFooter: "© 2026 كلينيك OS · جميع الحقوق محفوظة",
    rightTitle: "مرحباً بعودتك",
    rightSub: "سجّل دخولك إلى لوحة تحكم العيادة",
    dividerText: "اختر مساحة عمل عيادتك",
    clinicName: "مركز النور الطبي",
    labelEmail: "البريد الإلكتروني",
    labelPass: "كلمة المرور",
    emailPlaceholder: "doctor@clinic.com",
    rememberText: "تذكّرني",
    forgotText: "نسيت كلمة المرور؟",
    btnLoginText: "الدخول إلى لوحة التحكم",
    secureText: "تشفير SSL 256-bit · متوافق مع معايير HIPAA",
    footerText: "ليس لديك حساب؟",
    footerLink: "ابدأ تجربتك المجانية ←",
    errors: { required: "هذا الحقل مطلوب", email: "البريد الإلكتروني غير صحيح" },
  },
  en: {
    dir: "ltr",
    brandSub: "Clinic Management Platform",
    leftHeadline: "Manage your clinic<br>smarter, not harder.",
    leftSub: "A complete SaaS platform for clinics and medical centers across Egypt and the GCC region.",
    features: ["Multi-branch clinic management", "Smart appointment scheduling", "Patient records & medical history", "Financial dashboard & invoicing", "WhatsApp & SMS reminders"],
    leftFooter: "© 2026 ClinicOS · All rights reserved",
    rightTitle: "Welcome back",
    rightSub: "Sign in to your clinic dashboard",
    dividerText: "Select your clinic workspace",
    clinicName: "Al Nour Medical Center",
    labelEmail: "Email address",
    labelPass: "Password",
    emailPlaceholder: "doctor@clinic.com",
    rememberText: "Remember me",
    forgotText: "Forgot password?",
    btnLoginText: "Sign in to dashboard",
    secureText: "256-bit SSL encrypted · HIPAA-ready",
    footerText: "Don't have an account?",
    footerLink: "Start free trial →",
    errors: { required: "This field is required", email: "Invalid email address" },
  },
};

let currentLang = "ar";

function setLang(lang) {
  currentLang = lang;
  const t = translations[lang];
  const wrap = document.getElementById("authWrap");
  wrap.setAttribute("dir", t.dir);
  document.documentElement.setAttribute("lang", lang);
  document.documentElement.setAttribute("dir", t.dir);
  document.body.style.fontFamily = lang === "ar" ? "var(--font-ar)" : "var(--font-en)";

  document.getElementById("brandSub").textContent = t.brandSub;
  document.getElementById("leftHeadline").innerHTML = t.leftHeadline;
  document.getElementById("leftSub").textContent = t.leftSub;
  document.getElementById("leftFooter").textContent = t.leftFooter;
  document.getElementById("rightTitle").textContent = t.rightTitle;
  document.getElementById("rightSub").textContent = t.rightSub;
  document.getElementById("dividerText").textContent = t.dividerText;
  document.getElementById("clinicName").textContent = t.clinicName;
  document.getElementById("labelEmail").textContent = t.labelEmail;
  document.getElementById("labelPass").textContent = t.labelPass;
  document.getElementById("inputEmail").placeholder = t.emailPlaceholder;
  document.getElementById("rememberText").textContent = t.rememberText;
  document.getElementById("forgotText").textContent = t.forgotText;
  document.getElementById("btnLoginText").textContent = t.btnLoginText;
  document.getElementById("secureText").textContent = t.secureText;
  document.getElementById("footerText").textContent = t.footerText;
  document.getElementById("footerLink").textContent = t.footerLink;

  const features = document.querySelectorAll("#featureList .feature-item span");
  features.forEach((el, i) => {
    el.textContent = t.features[i];
  });

  const isRTL = lang === "ar";
  document.querySelectorAll(".input-icon").forEach((icon) => {
    icon.style.right = isRTL ? "12px" : "auto";
    icon.style.left = isRTL ? "auto" : "12px";
  });
  document.getElementById("togglePass").style.left = isRTL ? "12px" : "auto";
  document.getElementById("togglePass").style.right = isRTL ? "auto" : "12px";

  document.getElementById("inputEmail").style.padding = isRTL ? "10px 38px 10px 12px" : "10px 12px 10px 38px";
  document.getElementById("inputPass").style.padding = "10px 38px 10px 38px";

  document.getElementById("btnAr").classList.toggle("active", lang === "ar");
  document.getElementById("btnEn").classList.toggle("active", lang === "en");

  clearErrors();
}

function showError(inputId, errId, message) {
  document.getElementById(inputId).classList.add("input-error");
  const errEl = document.getElementById(errId);
  errEl.textContent = message;
  errEl.classList.add("show");
}

function clearErrors() {
  ["inputEmail", "inputPass"].forEach((id) => document.getElementById(id).classList.remove("input-error"));
  ["errEmail", "errPass"].forEach((id) => {
    document.getElementById(id).classList.remove("show");
    document.getElementById(id).textContent = "";
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

document.addEventListener("DOMContentLoaded", () => {
  setLang("ar");

  document.getElementById("togglePass").addEventListener("click", function () {
    const input = document.getElementById("inputPass");
    const isHidden = input.type === "password";
    input.type = isHidden ? "text" : "password";
    this.classList.toggle("ti-eye", !isHidden);
    this.classList.toggle("ti-eye-off", isHidden);
  });

  document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    clearErrors();
    const t = translations[currentLang];
    const email = document.getElementById("inputEmail").value.trim();
    const pass = document.getElementById("inputPass").value;
    let valid = true;

    if (!email) {
      showError("inputEmail", "errEmail", t.errors.required);
      valid = false;
    } else if (!isValidEmail(email)) {
      showError("inputEmail", "errEmail", t.errors.email);
      valid = false;
    }

    if (!pass) {
      showError("inputPass", "errPass", t.errors.required);
      valid = false;
    }

    if (!valid) return;

    const btn = document.getElementById("btnLogin");
    const btnText = document.getElementById("btnLoginText");
    const original = btnText.textContent;
    btn.disabled = true;
    btnText.textContent = currentLang === "ar" ? "جاري الدخول..." : "Signing in...";

    // Placeholder for actual API call (e.g. POST /api/login)
    setTimeout(() => {
      btn.disabled = false;
      btnText.textContent = original;
      alert(currentLang === "ar" ? "تم تسجيل الدخول بنجاح (تجريبي)" : "Logged in successfully (demo)");
    }, 1000);
  });
});
