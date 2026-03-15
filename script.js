/* 
   Loving Homes - سكربت التفاعل
   - تأثير شريط التنقل الثابت
   - تبديل قائمة الجوال
   - التمرير السلس وتغذية مرتدة لإرسال النموذج
*/

document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const navLinks = document.querySelector(".nav-links");
  const contactForm = document.getElementById("contactForm");

  // شريط تنقل ثابت عند التمرير
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.style.padding = "10px 0";
      navbar.style.backgroundColor = "rgba(255, 255, 255, 0.95)";
    } else {
      navbar.style.padding = "15px 0";
      navbar.style.backgroundColor = "rgba(255, 255, 255, 0.7)";
    }
  });

  // تبديل قائمة الجوال
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
      navLinks.style.display =
        navLinks.style.display === "flex" ? "none" : "flex";
      if (navLinks.style.display === "flex") {
        navLinks.style.position = "absolute";
        navLinks.style.top = "100%";
        navLinks.style.right = "0";
        navLinks.style.width = "100%";
        navLinks.style.flexDirection = "column";
        navLinks.style.backgroundColor = "#fff";
        navLinks.style.padding = "20px";
        navLinks.style.textAlign = "center";
        navLinks.style.boxShadow = "0 5px 10px rgba(0,0,0,0.1)";
      }
    });
  }

  // التغذية الراجعة لإرسال النموذج
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector("button");
      const originalText = btn.innerHTML;

      btn.innerHTML = 'تم الإرسال بنجاح! <i class="fas fa-check"></i>';
      btn.style.backgroundColor = "#4CAF50";
      btn.disabled = true;

      setTimeout(() => {
        contactForm.reset();
        btn.innerHTML = originalText;
        btn.style.backgroundColor = "";
        btn.disabled = false;
      }, 3000);
    });
  }

  // التمرير السلس للروابط الداخلية
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth",
      });
    });
  });
});
