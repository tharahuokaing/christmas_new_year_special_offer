// ============================================
// EVENT DATA: CHRISTMAS & NEW YEAR 2026
// ============================================
const eventsData = {
    christmas: {
        bodyClass: 'theme-christmas',
        badge: '🎄 CHRISTMAS DAY SPECIAL 🎅',
        headlineEn: '50% OFF TICKETS',
        headlineKm: 'ការបញ្ចុះតម្លៃ ៥០% លើសំបុត្រកុន',
        kmTitle: '📢 សេចក្តីប្រកាសព័ត៌មានពិសេសបុណ្យណូអែល!',
        kmBody: `នៅថ្ងៃទី <strong>២៥ ខែធ្នូ ឆ្នាំ២០២៦</strong> ខាងមុខនេះ! ទទួលបានការបញ្ចុះតម្លៃពិសេស <strong>៥០%</strong> លើគ្រប់សំបុត្រកុនទាំងអស់នៅ <strong>Legend Cinema</strong> សម្រាប់អតិថិជនទាំងអស់ ក្រោមកិច្ចសហការជាមួយ <strong>ធនាគារ ហួកាំង ថារ៉ា</strong> ក្នុងឱកាសបុណ្យគ្រីស្មាស (Christmas Day)!`,
        kmHighlight: `🎁 កុំភ្លេចចូលរួមទាំងអស់គ្នា និងស្លៀកពាក់បែបរដូវរងា/បុណ្យណូអែលដ៏ស្រស់ស្អាត! ពួកយើងមានទីតាំងកម្សាន្តដ៏រីករាយ និងភ្លឺចិញ្ចាចនៅ <strong>ខាងមុខព្រះបរមរាជវាំង</strong>!`,
        enTitle: '📢 Special Christmas Day Announcement!',
        enBody: `On <strong>December 25, 2026</strong>! Get an exclusive <strong>50% DISCOUNT</strong> on all movie tickets at <strong>Legend Cinema</strong> for all customers, in collaboration with <strong>Huokaing Thara Bank</strong> for the Christmas Day celebration!`,
        enHighlight: `🎄 Don't forget to join us and wear festive holiday outfits! We will have a joyful, brightly lit event space setup in front of the <strong>Royal Palace, Kingdom of Cambodia</strong>!`,
        eventDate: '25 December 2026 / ២៥ ធ្នូ ២០២៦',
        eventLocation: 'In front of Royal Palace / មុខព្រះបរមរាជវាំង',
        ctaText: 'JOIN THE CHRISTMAS EVENT NOW',
        joinMessage: '🎄 សូមអរគុណ! ការចុះឈ្មោះចូលរួមពិធីបុណ្យណូអែល (២៥ ធ្នូ ២០២៦) របស់អ្នកត្រូវបានកត់ត្រា! / Thank you! Your Christmas event interest is confirmed!',
        decos: ['❄️', '🎄', '🎁']
    },
    newyear: {
        bodyClass: 'theme-newyear',
        badge: '🎆 HAPPY NEW YEAR 2027 EVE 🥂',
        headlineEn: '50% OFF TICKETS',
        headlineKm: 'អបអរសាទរឆ្នាំថ្មី បញ្ចុះតម្លៃ ៥០%',
        kmTitle: '📢 សេចក្តីប្រកាសព័ត៌មានពិសេសឆ្លងឆ្នាំសកល!',
        kmBody: `នៅថ្ងៃទី <strong>៣១ ខែធ្នូ ឆ្នាំ២០២៦</strong> ខាងមុខនេះ! អបអរសាទររាត្រីឆ្លងឆ្នាំសកលជាមួយការបញ្ចុះតម្លៃ <strong>៥០%</strong> លើគ្រប់សំបុត្រកុនទាំងអស់នៅ <strong>Legend Cinema</strong> ក្រោមកិច្ចសហការជាមួយ <strong>ធនាគារ ហួកាំង ថារ៉ា</strong>!`,
        kmHighlight: `🎆 កុំភ្លេចមកជួបជុំគ្នារាប់ថយក្រោយឆ្លងឆ្នាំ និងទស្សនាកាំជ្រួចដ៏ស្រស់ស្អាតនៅ <strong>ខាងមុខព្រះបរមរាជវាំង</strong>!`,
        enTitle: '📢 Special New Year\'s Eve Announcement!',
        enBody: `On <strong>December 31, 2026</strong>! Celebrate New Year's Eve with an exclusive <strong>50% DISCOUNT</strong> on all movie tickets at <strong>Legend Cinema</strong>, brought to you by <strong>Huokaing Thara Bank</strong>!`,
        enHighlight: `🎇 Join the countdown party, enjoy dazzling lights, and celebrate the arrival of 2027 in front of the <strong>Royal Palace, Kingdom of Cambodia</strong>!`,
        eventDate: '31 December 2026 / ៣១ ធ្នូ ២០២៦',
        eventLocation: 'In front of Royal Palace / មុខព្រះបរមរាជវាំង',
        ctaText: 'JOIN THE NEW YEAR EVENT NOW',
        joinMessage: '🎆 សូមអរគុណ! ការចុះឈ្មោះចូលរួមរាត្រីឆ្លងឆ្នាំ (៣១ ធ្នូ ២០២៦) របស់អ្នកត្រូវបានកត់ត្រា! / Thank you! Your New Year\'s Eve event interest is confirmed!',
        decos: ['🎆', '✨', '🥂']
    }
};

// Track currently selected event
let currentEvent = 'christmas';

// ============================================
// SWITCH EVENT FUNCTION (Christmas / New Year)
// ============================================
function switchEvent(eventKey) {
    const data = eventsData[eventKey];
    if (!data) return;

    currentEvent = eventKey;

    // Update <body> theme class
    document.body.classList.remove('theme-christmas', 'theme-newyear');
    document.body.classList.add(data.bodyClass);

    // Update active tab button styling
    document.querySelectorAll('.tab-btn').forEach((btn) => {
        const isActive = btn.getAttribute('data-event') === eventKey;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    // Update header & banner text
    document.getElementById('event-badge').textContent = data.badge;
    document.getElementById('headline-en').textContent = data.headlineEn;
    document.getElementById('headline-km').textContent = data.headlineKm;

    // Update Khmer content
    document.getElementById('km-title').textContent = data.kmTitle;
    document.getElementById('km-body').innerHTML = data.kmBody;
    document.getElementById('km-highlight').innerHTML = data.kmHighlight;

    // Update English content
    document.getElementById('en-title').textContent = data.enTitle;
    document.getElementById('en-body').innerHTML = data.enBody;
    document.getElementById('en-highlight').innerHTML = data.enHighlight;

    // Update event details
    document.getElementById('event-date').textContent = data.eventDate;
    document.getElementById('event-location').textContent = data.eventLocation;

    // Update CTA button & clear previous status message
    const ctaBtn = document.getElementById('cta-button');
    ctaBtn.textContent = data.ctaText;
    ctaBtn.disabled = false;
    ctaBtn.style.opacity = '1';

    document.getElementById('status-message').textContent = '';

    // Update floating decorations
    document.getElementById('deco-1').textContent = data.decos[0];
    document.getElementById('deco-2').textContent = data.decos[1];
    document.getElementById('deco-3').textContent = data.decos[2];
}

// ============================================
// HANDLE JOIN BUTTON CLICK
// ============================================
function handleJoin() {
    const data = eventsData[currentEvent];
    const statusEl = document.getElementById('status-message');
    const ctaBtn = document.getElementById('cta-button');

    statusEl.textContent = data.joinMessage;
    ctaBtn.textContent = currentEvent === 'christmas'
        ? '✅ REGISTERED FOR CHRISTMAS'
        : '✅ REGISTERED FOR NEW YEAR';
    ctaBtn.style.opacity = '0.9';
}
