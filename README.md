# Plan Your Engaged Learning – SI 338 Final Project

**Live site:** https://alaincastanos.github.io/338finalproject/

My SI 338 (Fall 2026) final project. It's a coding project that builds on my Client Project, a site for the UMSI Engaged Learning Office (ELO). The client project only explained the three phases of an engaged learning project. This version adds accessible JavaScript tools so students can actually plan and track their own experience.

## What's new in the final project

| Feature | Where | What it does |
|---|---|---|
| Readiness Checklist | Preparing, Starting, During pages | Check off steps, see a progress bar, and get a message when a phase is done. Progress is saved with `localStorage` and there's a "Reset my progress" button. Screen readers hear each change through a `role="status"` live region. |
| Your Progress tracker | Home page | Reads all three checklists and shows progress for each phase. It also tells you where to pick up next. If the site is open in two tabs, they stay in sync through the `storage` event. |
| FAQ accordion | New `faq.html` page | Follows the WAI-ARIA accordion pattern (`button` inside the heading, `aria-expanded`, `aria-controls`). Includes Expand all / Collapse all, a live search with an announced result count, and links that open one question (e.g. `faq.html#scope-changes`). |
| Adaptive navigation | Every page | On phones the main nav collapses behind a Menu button (WAI-ARIA disclosure pattern). Escape closes it and returns focus to the button. |
| New wide breakpoint (1280px+) | Phase pages | "On this page" turns into a sticky sidebar. `IntersectionObserver` highlights the section you're reading with `aria-current="location"`. |
| Print stylesheet | Every page | Prints the checklist with your checks, every FAQ answer, and the URLs of resource links. |
| Accessibility fixes | Every page | Internal links no longer open new tabs. External links that do now say "(opens in new tab)" to screen readers. Fixed a mobile overflow bug on the Starting page. |

Everything is **progressive enhancement**. With JavaScript turned off, all content, links and checkboxes still work. The JS-only tools stay hidden instead of showing broken buttons.

## Files

```
index.html, prep.html, start.html, during.html, faq.html, 404.html
css/html5reset.css   - reset (unchanged)
css/style.css        - mobile first, then 768px, 1024px, 1280px (new) and print (new)
js/script.js         - footer year, mobile menu, "on this page" highlighting
js/checklist.js      - readiness checklist + home page progress tracker
js/faq.js            - FAQ accordion, search, open-from-link
```

## Testing

- Keyboard only (Tab / Shift+Tab / Enter / Space / Escape) and VoiceOver on macOS
- axe-core (WCAG 2.2 AA + best practices) at 375, 768, 1024 and 1440px: 0 violations on every page
- W3C Nu HTML Checker: 0 errors on every page. W3C CSS Validator: 0 errors, 0 warnings
- Tested with JavaScript disabled, and in print preview

## References

- WAI-ARIA Authoring Practices: [Accordion](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/), [Disclosure](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/)
- MDN: [localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage), [Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API), [status role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/status_role), [aria-current](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-current)
- WebAIM: [Invisible Content Just for Screen Reader Users](https://webaim.org/techniques/css/invisiblecontent/)
- U-M brand colors: https://brand.umich.edu/design-resources/colors/
- Photo credits and content-drafting notes are in comments in each HTML file. AI-assistance notes are at the bottom of `js/script.js`.
