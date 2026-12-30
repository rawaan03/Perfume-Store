document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            mainNav.classList.toggle("open");
        });
    }

    const filterButtons = document.querySelectorAll(".filter-btn");
    const perfumeCards = document.querySelectorAll("#perfumeGrid .perfume-card");

    if (filterButtons.length > 0) {
        filterButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                filterButtons.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");

                const filterValue = btn.getAttribute("data-filter");

                perfumeCards.forEach((card) => {
                    const category = card.getAttribute("data-category");
                    if (filterValue === "all" || category === filterValue) {
                        card.classList.remove("hidden");
                    } else {
                        card.classList.add("hidden");
                    }
                });
            });
        });
    }

    const orderForm = document.getElementById("orderForm");
    const formFeedback = document.getElementById("formFeedback");

    if (orderForm) {
        orderForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const fullName = document.getElementById("fullName").value.trim();
            const email = document.getElementById("email").value.trim();
            const perfume = document.getElementById("perfumeSelect").value;
            const notes = document.getElementById("notes").value.trim();

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!fullName || !email || !perfume || !notes) {
                formFeedback.textContent = "يرجى تعبئة جميع الحقول المطلوبة.";
                formFeedback.className = "form-feedback error";
                return;
            }

            if (!emailPattern.test(email)) {
                formFeedback.textContent = "يرجى ادخال بريد الكتروني صحيح.";
                formFeedback.className = "form-feedback error";
                return;
            }

            formFeedback.textContent = `شكرا لك يا ${fullName}! تم استلام طلبك لعطر (${perfume}) بنجاح.`;
            formFeedback.className = "form-feedback success";
            orderForm.reset();
        });
    }
});
