const EVENT_DATA = {
    christmas: {
        themeClass: "theme-christmas",
        heroImage: "bank_christmas_2026.jpg",
        heroAlt: "Christmas Day 2026 Promotion - Legend Cinema & Huokaing Thara Bank",
        badge: "🎄 CHRISTMAS DAY SPECIAL • ២៥ ធ្នូ ២០២៦ 🎅",
        headlineEn: "50% OFF TICKETS",
        headlineKm: "ការបញ្ចុះតម្លៃ ៥០% លើសំបុត្រកុន • បុណ្យណូអែល",
        kmTitle: "📢 សេចក្តីប្រកាសព័ត៌មានពិសេសបុណ្យណូអែល!",
        kmBody: "នៅថ្ងៃទី <strong>២៥ ខែធ្នូ ឆ្នាំ២០២៦</strong> ខាងមុខនេះ! ទទួលបានការបញ្ចុះតម្លៃពិសេស <strong>៥០%</strong> លើគ្រប់សំបុត្រកុនទាំងអស់នៅ <strong>Legend Cinema</strong> សម្រាប់អតិថិជនទាំងអស់ ក្រោមកិច្ចសហការជាមួយ <strong>ធនាគារ ហួកាំង ថារ៉ា</strong> ក្នុងឱកាសបុណ្យគ្រីស្មាស (Christmas Day)!",
        kmHighlight: "🎁 កុំភ្លេចចូលរួមទាំងអស់គ្នា និងស្លៀកពាក់បែបរដូវរងា/បុណ្យណូអែលដ៏ស្រស់ស្អាត! ពួកយើងមានទីតាំងកម្សាន្តដ៏រីករាយ និងភ្លឺចិញ្ចាចនៅ <strong>ខាងមុខព្រះបរមរាជវាំង</strong>!",
        enTitle: "📢 Special Christmas Day Announcement!",
        enBody: "On <strong>December 25, 2026</strong>! Get an exclusive <strong>50% DISCOUNT</strong> on all movie tickets at <strong>Legend Cinema</strong> for all customers, in collaboration with <strong>Huokaing Thara Bank</strong> for the Christmas Day celebration!",
        enHighlight: "🎄 Don't forget to join us and wear festive holiday outfits! We will have a joyful, brightly lit event space setup in front of the <strong>Royal Palace, Kingdom of Cambodia</strong>!",
        dateText: "25 December 2026 / ២៥ ធ្នូ ២០២៦",
        locationText: "In front of Royal Palace / មុខព្រះបរមរាជវាំង",
        ctaText: "JOIN THE CHRISTMAS EVENT NOW (25 DEC 2026)",
        joinConfirm: "🎄 You're registered for the Christmas Day Event on 25 December 2026! / អ្នកបានចុះឈ្មោះចូលរួមកម្មវិធីបុណ្យណូអែល ថ្ងៃទី ២៥ ធ្នូ ២០២៦ រួចរាល់!"
    },
    newyear: {
        themeClass: "theme-newyear",
        heroImage: "bank_newyear_2027.jpg",
        heroAlt: "Happy New Year 2027 Countdown Promotion - Legend Cinema & Huokaing Thara Bank",
        badge: "🎆 HAPPY NEW YEAR SPECIAL • ៣១ ធ្នូ ២០២៦ 🥂",
        headlineEn: "50% OFF TICKETS",
        headlineKm: "ការបញ្ចុះតម្លៃ ៥០% លើសំបុត្រកុន • ឆ្លងឆ្នាំសកល",
        kmTitle: "📢 សេចក្តីប្រកាសព័ត៌មានពិសេសបុណ្យឆ្លងឆ្នាំសកល!",
        kmBody: "នៅថ្ងៃទី <strong>៣១ ខែធ្នូ ឆ្នាំ២០២៦</strong> ខាងមុខនេះ! ទទួលបានការបញ្ចុះតម្លៃពិសេស <strong>៥០%</strong> លើគ្រប់សំបុត្រកុនទាំងអស់នៅ <strong>Legend Cinema</strong> សម្រាប់អតិថិជនទាំងអស់ ក្រោមកិច្ចសហការជាមួយ <strong>ធនាគារ ហួកាំង ថារ៉ា</strong> ដើម្បីអបអរសាទរឆ្នាំថ្មី (Happy New Year)!",
        kmHighlight: "🎆 កុំភ្លេចចូលរួមរាប់ថយក្រោយឆ្លងឆ្នាំទាំងអស់គ្នា! ពួកយើងមានកម្មវិធីកម្សាន្ត និងកាំជ្រួចដ៏អស្ចារ្យនៅ <strong>ខាងមុខព្រះបរមរាជវាំង</strong>!",
        enTitle: "📢 Special Happy New Year Announcement!",
        enBody: "On <strong>December 31, 2026</strong>! Get an exclusive <strong>50% DISCOUNT</strong> on all movie tickets at <strong>Legend Cinema</strong> for all customers, in collaboration with <strong>Huokaing Thara Bank</strong> for the Happy New Year celebration!",
        enHighlight: "🥂 Don't forget to join us for the New Year celebration! We will have an exciting event space setup in front of the <strong>Royal Palace, Kingdom of Cambodia</strong>!",
        dateText: "31 December 2026 / ៣១ ធ្នូ ២០២៦",
        locationText: "In front of Royal Palace / មុខព្រះបរមរាជវាំង",
        ctaText: "JOIN THE NEW YEAR EVENT NOW (31 DEC 2026)",
        joinConfirm: "🎆 You're registered for the Happy New Year Event on 31 December 2026! / អ្នកបានចុះឈ្មោះចូលរួមកម្មវិធីឆ្លងឆ្នាំ ថ្ងៃទី ៣១ ធ្នូ ២០២៦ រួចរាល់!"
    }
};

let currentEventKey = "christmas";

function switchEvent(eventKey) {
    const data = EVENT_DATA[eventKey];
    if (!data) return;

    currentEventKey = eventKey;
    document.body.className = data.themeClass;

    // Update active tab styling
    document.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.event === eventKey);
    });

    // Update hero image & texts
    const heroImg = document.getElementById("hero-image");
    heroImg.src = data.heroImage;
    heroImg.alt = data.heroAlt;

    document.getElementById("event-badge").textContent = data.badge;
    document.getElementById("headline-en").textContent = data.headlineEn;
    document.getElementById("headline-km").textContent = data.headlineKm;

    document.getElementById("km-title").innerHTML = data.kmTitle;
    document.getElementById("km-body").innerHTML = data.kmBody;
    document.getElementById("km-highlight").innerHTML = data.kmHighlight;

    document.getElementById("en-title").innerHTML = data.enTitle;
    document.getElementById("en-body").innerHTML = data.enBody;
    document.getElementById("en-highlight").innerHTML = data.enHighlight;

    document.getElementById("event-date").textContent = data.dateText;
    document.getElementById("event-location").textContent = data.locationText;
    document.getElementById("cta-button").textContent = data.ctaText;

    // Update floating icons
    if (eventKey === "christmas") {
        document.getElementById("deco-1").textContent = "❄️";
        document.getElementById("deco-2").textContent = "🎄";
        document.getElementById("deco-3").textContent = "🎁";
    } else {
        document.getElementById("deco-1").textContent = "🎆";
        document.getElementById("deco-2").textContent = "🥂";
        document.getElementById("deco-3").textContent = "✨";
    }

    // Clear previous confirmation message on switch
    document.getElementById("status-message").textContent = "";
}

function handleJoin() {
    const data = EVENT_DATA[currentEventKey];
    const statusEl = document.getElementById("status-message");
    if (data && statusEl) {
        statusEl.textContent = data.joinConfirm;
    }
}

// Initialize default event on load
document.addEventListener("DOMContentLoaded", () => {
    switchEvent("christmas");
});
