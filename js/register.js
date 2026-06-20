/* ============================================
   ClinicOS Register Page Logic
   ============================================ */

const translations = {
  ar: {
    dir: "rtl",
    lang: "ar",
    brandSub: "منصة إدارة العيادات",
    leftHeadline: "ابدأ رحلتك مع<br>إدارة عيادة احترافية",
    leftSub: "انضم لمئات العيادات في مصر ودول الخليج اللي بتدير أعمالها بكفاءة أكبر.",
    steps: [
      { title: "بيانات الحساب", desc: "معلوماتك الأساسية" },
      { title: "بيانات العيادة", desc: "اسم العيادة والتخصص" },
      { title: "تأكيد البريد", desc: "كود التحقق" },
    ],
    leftFooter: "© 2026 كلينيك OS · جميع الحقوق محفوظة",
    rightTitle: "إنشاء حساب جديد",
    rightSub: "أدخل بياناتك للبدء في تجربتك المجانية لمدة 14 يوم",
    labelFirstName: "الاسم الأول",
    labelLastName: "الاسم الأخير",
    labelEmail: "البريد الإلكتروني",
    labelPhone: "رقم الهاتف",
    labelPassword: "كلمة المرور",
    labelConfirm: "تأكيد كلمة المرور",
    labelClinicType: "نوع المنشأة",
    typeSolo: "عيادة فردية",
    typeMulti: "مركز / فروع متعددة",
    termsText: 'أوافق على <a href="#">الشروط والأحكام</a> و<a href="#">سياسة الخصوصية</a>',
    btnRegisterText: "إنشاء الحساب",
    dividerText: "أو سجّل عبر",
    googleText: "التسجيل عبر Google",
    footerText: "لديك حساب بالفعل؟",
    footerLink: "سجّل الدخول ←",
    placeholders: {
      firstName: "أحمد",
      lastName: "السيد",
      email: "doctor@clinic.com",
      phone: "1xxxxxxxxx",
      password: "••••••••",
      confirm: "••••••••",
    },
    errors: {
      required: "هذا الحقل مطلوب",
      email: "البريد الإلكتروني غير صحيح",
      phone: "رقم الهاتف غير صحيح",
      passwordShort: "كلمة المرور يجب ألا تقل عن 8 أحرف",
      passwordMismatch: "كلمتا المرور غير متطابقتين",
      terms: "يجب الموافقة على الشروط والأحكام",
    },
    strength: ["ضعيفة جداً", "ضعيفة", "متوسطة", "قوية"],
  },
  en: {
    dir: "ltr",
    lang: "en",
    brandSub: "Clinic Management Platform",
    leftHeadline: "Start your journey with<br>professional clinic management",
    leftSub: "Join hundreds of clinics across Egypt and the GCC running their operations more efficiently.",
    steps: [
      { title: "Account details", desc: "Your basic information" },
      { title: "Clinic details", desc: "Clinic name & specialty" },
      { title: "Email verification", desc: "Confirmation code" },
    ],
    leftFooter: "© 2026 ClinicOS · All rights reserved",
    rightTitle: "Create your account",
    rightSub: "Enter your details to start your 14-day free trial",
    labelFirstName: "First name",
    labelLastName: "Last name",
    labelEmail: "Email address",
    labelPhone: "Phone number",
    labelPassword: "Password",
    labelConfirm: "Confirm password",
    labelClinicType: "Facility type",
    typeSolo: "Solo clinic",
    typeMulti: "Multi-branch center",
    termsText: 'I agree to the <a href="#">Terms & Conditions</a> and <a href="#">Privacy Policy</a>',
    btnRegisterText: "Create account",
    dividerText: "Or sign up with",
    googleText: "Sign up with Google",
    footerText: "Already have an account?",
    footerLink: "Sign in →",
    placeholders: {
      firstName: "Ahmed",
      lastName: "Elsayed",
      email: "doctor@clinic.com",
      phone: "1xxxxxxxxx",
      password: "••••••••",
      confirm: "••••••••",
    },
    errors: {
      required: "This field is required",
      email: "Invalid email address",
      phone: "Invalid phone number",
      passwordShort: "Password must be at least 8 characters",
      passwordMismatch: "Passwords do not match",
      terms: "You must agree to the terms",
    },
    strength: ["Very weak", "Weak", "Medium", "Strong"],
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

  document.getElementById("labelFirstName").textContent = t.labelFirstName;
  document.getElementById("labelLastName").textContent = t.labelLastName;
  document.getElementById("labelEmail").textContent = t.labelEmail;
  document.getElementById("labelPhone").textContent = t.labelPhone;
  document.getElementById("labelPassword").textContent = t.labelPassword;
  document.getElementById("labelConfirm").textContent = t.labelConfirm;
  document.getElementById("labelClinicType").textContent = t.labelClinicType;
  document.getElementById("typeSolo").textContent = t.typeSolo;
  document.getElementById("typeMulti").textContent = t.typeMulti;
  document.getElementById("termsText").innerHTML = t.termsText;
  document.getElementById("btnRegisterText").textContent = t.btnRegisterText;
  document.getElementById("dividerText").textContent = t.dividerText;
  document.getElementById("googleText").textContent = t.googleText;
  document.getElementById("footerText").textContent = t.footerText;
  document.getElementById("footerLink").textContent = t.footerLink;

  document.getElementById("inputFirstName").placeholder = t.placeholders.firstName;
  document.getElementById("inputLastName").placeholder = t.placeholders.lastName;
  document.getElementById("inputEmail").placeholder = t.placeholders.email;
  document.getElementById("inputPhone").placeholder = t.placeholders.phone;
  document.getElementById("inputPassword").placeholder = t.placeholders.password;
  document.getElementById("inputConfirm").placeholder = t.placeholders.confirm;

  const stepItems = document.querySelectorAll("#stepsList .step-item");
  stepItems.forEach((el, i) => {
    el.querySelector(".step-title").textContent = t.steps[i].title;
    el.querySelector(".step-desc").textContent = t.steps[i].desc;
  });

  // flip icon sides for RTL/LTR
  const isRTL = lang === "ar";
  document.querySelectorAll(".input-icon").forEach((icon) => {
    icon.style.right = isRTL ? "12px" : "auto";
    icon.style.left = isRTL ? "auto" : "12px";
  });
  document.querySelectorAll(".toggle-pass-icon").forEach((icon) => {
    icon.style.left = isRTL ? "12px" : "auto";
    icon.style.right = isRTL ? "auto" : "12px";
  });
  document.querySelectorAll(".form-input").forEach((input) => {
    if (input.id === "inputPassword" || input.id === "inputConfirm") {
      input.style.padding = isRTL ? "10px 38px 10px 38px" : "10px 38px 10px 38px";
    } else if (input.classList.contains("phone-input")) {
      input.style.padding = "10px 12px";
    } else {
      input.style.padding = isRTL ? "10px 38px 10px 12px" : "10px 12px 10px 38px";
    }
  });

  document.getElementById("btnAr").classList.toggle("active", lang === "ar");
  document.getElementById("btnEn").classList.toggle("active", lang === "en");

  clearAllErrors();
}

function showError(inputId, errId, message) {
  const input = document.getElementById(inputId);
  const errEl = document.getElementById(errId);
  input.classList.add("input-error");
  errEl.textContent = message;
  errEl.classList.add("show");
}

function clearError(inputId, errId) {
  const input = document.getElementById(inputId);
  const errEl = document.getElementById(errId);
  input.classList.remove("input-error");
  errEl.classList.remove("show");
  errEl.textContent = "";
}

function clearAllErrors() {
  [
    ["inputFirstName", "errFirstName"],
    ["inputLastName", "errLastName"],
    ["inputEmail", "errEmail"],
    ["inputPhone", "errPhone"],
    ["inputPassword", "errPassword"],
    ["inputConfirm", "errConfirm"],
  ].forEach(([i, e]) => clearError(i, e));
  document.getElementById("errTerms").classList.remove("show");
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  return /^\d{8,12}$/.test(phone.trim());
}

function checkPasswordStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

function updateStrengthUI(pw) {
  const wrap = document.getElementById("strengthWrap");
  if (!pw) {
    wrap.style.display = "none";
    return;
  }
  wrap.style.display = "block";
  const score = checkPasswordStrength(pw);
  const colors = ["#D9483F", "#E0A526", "#19A7CE", "#1FA97C"];
  const t = translations[currentLang];
  for (let i = 1; i <= 4; i++) {
    const bar = document.getElementById("bar" + i);
    bar.style.background = i <= score ? colors[score - 1] : "#E4E8ED";
  }
  document.getElementById("strengthText").textContent = t.strength[Math.max(score - 1, 0)];
  document.getElementById("strengthText").style.color = colors[Math.max(score - 1, 0)];
}

function togglePasswordVisibility(inputId, iconEl) {
  const input = document.getElementById(inputId);
  const isHidden = input.type === "password";
  input.type = isHidden ? "text" : "password";
  iconEl.classList.toggle("ti-eye", !isHidden);
  iconEl.classList.toggle("ti-eye-off", isHidden);
}

function validateForm() {
  clearAllErrors();
  const t = translations[currentLang];
  let valid = true;

  const firstName = document.getElementById("inputFirstName").value.trim();
  const lastName = document.getElementById("inputLastName").value.trim();
  const email = document.getElementById("inputEmail").value.trim();
  const phone = document.getElementById("inputPhone").value.trim();
  const password = document.getElementById("inputPassword").value;
  const confirm = document.getElementById("inputConfirm").value;
  const agreed = document.getElementById("agreeTerms").checked;

  if (!firstName) {
    showError("inputFirstName", "errFirstName", t.errors.required);
    valid = false;
  }
  if (!lastName) {
    showError("inputLastName", "errLastName", t.errors.required);
    valid = false;
  }

  if (!email) {
    showError("inputEmail", "errEmail", t.errors.required);
    valid = false;
  } else if (!isValidEmail(email)) {
    showError("inputEmail", "errEmail", t.errors.email);
    valid = false;
  }

  if (!phone) {
    showError("inputPhone", "errPhone", t.errors.required);
    valid = false;
  } else if (!isValidPhone(phone)) {
    showError("inputPhone", "errPhone", t.errors.phone);
    valid = false;
  }

  if (!password) {
    showError("inputPassword", "errPassword", t.errors.required);
    valid = false;
  } else if (password.length < 8) {
    showError("inputPassword", "errPassword", t.errors.passwordShort);
    valid = false;
  }

  if (!confirm) {
    showError("inputConfirm", "errConfirm", t.errors.required);
    valid = false;
  } else if (confirm !== password) {
    showError("inputConfirm", "errConfirm", t.errors.passwordMismatch);
    valid = false;
  }

  if (!agreed) {
    document.getElementById("errTerms").textContent = t.errors.terms;
    document.getElementById("errTerms").classList.add("show");
    valid = false;
  }

  return valid;
}

document.addEventListener("DOMContentLoaded", () => {
  setLang("ar");

  document.getElementById("inputPassword").addEventListener("input", (e) => {
    updateStrengthUI(e.target.value);
  });

  document.getElementById("togglePass1").addEventListener("click", function () {
    togglePasswordVisibility("inputPassword", this);
  });
  document.getElementById("togglePass2").addEventListener("click", function () {
    togglePasswordVisibility("inputConfirm", this);
  });

  document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validateForm()) return;

    const btn = document.getElementById("btnRegister");
    const btnText = document.getElementById("btnRegisterText");
    const originalText = btnText.textContent;
    btn.disabled = true;
    btnText.textContent = currentLang === "ar" ? "جاري الإنشاء..." : "Creating account...";

    // Placeholder for actual API call (e.g. POST /api/register)
    setTimeout(() => {
      btn.disabled = false;
      btnText.textContent = originalText;
      alert(currentLang === "ar" ? "تم إنشاء الحساب بنجاح (تجريبي)" : "Account created successfully (demo)");
    }, 1200);
  });
});
