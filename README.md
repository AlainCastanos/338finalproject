# SI 338 Final Project - Plan Your Engaged Learning

Live site: https://alaincastanos.github.io/338finalproject/

This is my final project for SI 338. I built on my client project (the site for the UMSI Engaged Learning Office) and added some JavaScript so students can track their progress instead of just reading about the phases.

## What I added

- **Checklist** on the Preparing, Starting and During pages. You check off steps, a progress bar updates, and it gets saved with localStorage so it's still there later. There's also a reset button.
- **Progress box** on the home page that shows how many steps you did in each phase.
- **FAQ page** (faq.html). Click a question to open the answer, expand all / collapse all, and a search box.
- **Menu button** on phones so the nav doesn't take up the whole screen.
- **New 1280px breakpoint**. On big screens the "On this page" links become a sidebar that stays on the side while you scroll.
- **Print styles** so the checklist and FAQ print nicely.
- Some fixes: links to my own pages don't open new tabs anymore, and the Starting page doesn't scroll sideways on phones.

If JavaScript is off you can still read everything, the JS stuff is just hidden.

## Files

- index.html, prep.html, start.html, during.html, faq.html, 404.html
- css/html5reset.css - reset
- css/style.css - my styles (mobile first, then 768px, 1024px, 1280px and print)
- js/script.js - footer year and menu button
- js/checklist.js - checklist and home page progress
- js/faq.js - FAQ questions and search

## Testing

- WAVE and axe on every page
- W3C HTML and CSS validators
- Keyboard only
- Phone, tablet and desktop sizes

## References

- WAI-ARIA accordion example: https://www.w3.org/WAI/ARIA/apg/patterns/accordion/
- MDN localStorage: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
- U-M colors: https://brand.umich.edu/design-resources/colors/
- Photo credits are in comments in the HTML files
