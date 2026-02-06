// telegramga gr ga sms borish bu

const form = document.getElementById("myForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const from = document.getElementById("name").value.trim();
    const to = document.getElementById("number").value.trim();

    // Bo'sh maydonlarni tekshirish
    if (!from || !to) {
        alert("Iltimos, barcha maydonlarni to'ldiring!");
        return;
    }

    const namePattern = /^[A-Za-zА-Яа-яЁё\s]+$/;
    if (!namePattern.test(from)) {
        alert("Ism faqat harflardan iborat bo'lishi kerak!");
        return;
    }

    const phonePattern = /^[0-9+]+$/;
    if (!phonePattern.test(to)) {
        alert("Telefon faqat raqam va '+' belgisi bilan bo'lishi kerak!");
        return;
    }

    const token = "8341170851:AAHLQyj1x6hjqBS7UhWQQK3QZV4SIykiLvY";
    const chat_id = "-1003544753105";
    const text = `<b>📩 Yangi foydalanuvchi!</b>\n🙂 Ism: <b>${from}</b>\n📧 Nomer: <b>${to}</b>`;
    const telegramUrl = `https://api.telegram.org/bot${token}/sendMessage`;

    fetch(telegramUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id, text, parse_mode: "HTML" })
    })
        .then(response => {
            if (response.ok) {
                form.reset();
                alert("Xabar yuborildi!");
            } else {
                alert("Xatolik yuz berdi. CORS muammosi bo'lishi mumkin.");
            }
        })
        .catch(error => {
            console.error("Xatolik:", error);
            alert("Xabar yuborilmadi. Internetga ulanishni tekshiring.");
        });
});
AOS.init();



// brend logo animatsiyasi bu
document.querySelector('.brends-track')
document.addEventListener("DOMContentLoaded", () => {
    const brends = document.querySelector(".brends");
    if (!brends) return;

    const items = brends.innerHTML.trim();

    brends.innerHTML = `
        <div class="brends-track">
            ${items}
            ${items}
        </div>
    `;
});



// burger menu bu
function burger_menu(){
    const menu = document.getElementById("menu");
    const burger = document.getElementById("burger");

    menu.classList.toggle("show");

    burger.classList.toggle("rotate");

    if (burger.classList.contains("fa-bars")) {
        burger.classList.replace("fa-bars", "fa-xmark");
    } else {
        burger.classList.replace("fa-xmark", "fa-bars");
    }
}

function closeMenu(){
    const menu = document.getElementById("menu");
    const burger = document.getElementById("burger");

    menu.classList.remove("show");

    burger.classList.remove("rotate");
    burger.classList.remove("fa-xmark");
    burger.classList.add("fa-bars");
}

