// Intense site script — forked from the source theme's index.js.
// Changes: no sliders (React Carousel), no GSAP, services cards reveal on hover/tap,
// old mobile menu removed (React Header owns it), null-guards; windows are React (win/*).
// No GSAP / SplitType any more: scroll-lit titles are CSS (ScrollWords),
// the doctor block with its parallax is gone, the smile title is static markup.

window.addEventListener("DOMContentLoaded", () => {
    // Sliders are React components now (Carousel.tsx, native scroll-snap).

    // Windows (booking, case stories, reviews, prices) are React since 7 Dec 2026:
    // src/components/sites/intense/win/*. The old div modals, the success modal
    // and the CF7 form handlers are gone; doctor cards open the booking window
    // through window.intenseOpenModal({ doctor }).
    const openBooking = (defaults) => {
        if (typeof window.intenseOpenModal === 'function') window.intenseOpenModal(defaults)
        else { const s = document.getElementById('section-booking'); if (s) s.scrollIntoView({ behavior: 'smooth' }) }
    }

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)')
    document.querySelectorAll('.services__card').forEach((card) => {
        card.addEventListener('click', (e) => {
            if (canHover.matches || e.target.closest('.group-btns, .svc__all, .svc__prices, .svc__rail, .svc__more')) return
            const wasOpen = card.classList.contains('is-open')
            document.querySelectorAll('.services__card.is-open').forEach((c) => c.classList.remove('is-open'))
            if (!wasOpen) card.classList.add('is-open')
        })
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.target === card) card.classList.toggle('is-open')
        })
    })

    // Doctor cards: tap/click toggles the description and swaps the photo.
    // Delegated on the slider (Swiper moves slides around in loop mode).
    const teamSlider = document.querySelector('#section-team')
    const toggleDoc = (card) => {
        const open = !card.classList.contains('is-open')
        teamSlider.querySelectorAll('.dcard.is-open').forEach((c) => {
            c.classList.remove('is-open'); c.setAttribute('aria-expanded', 'false')
        })
        if (open) { card.classList.add('is-open'); card.setAttribute('aria-expanded', 'true') }
    }
    if (teamSlider) {
        teamSlider.addEventListener('click', (e) => {
            const card = e.target.closest('.dcard')
            if (!card || card.classList.contains('dcard--staff')) return
            const book = e.target.closest('.dcard__book')
            if (book) {
                e.stopPropagation()
                // the booking window opens with this doctor chosen
                openBooking(book.dataset.doctor ? { doctor: book.dataset.doctor } : undefined)
                return
            }
            toggleDoc(card)
        })
        teamSlider.addEventListener('keydown', (e) => {
            const card = e.target.closest && e.target.closest('.dcard')
            if (!card || e.target !== card || (e.key !== 'Enter' && e.key !== ' ')) return
            e.preventDefault()
            toggleDoc(card)
        })
        // close an open card when the carousel moves to another doctor
        teamSlider.addEventListener('carousel:change', () =>
            teamSlider.querySelectorAll('.dcard.is-open').forEach((c) => { c.classList.remove('is-open'); c.setAttribute('aria-expanded', 'false') }))
    }
});
