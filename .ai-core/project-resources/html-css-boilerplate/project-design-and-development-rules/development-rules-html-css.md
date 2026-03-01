
## Project Structure

```
/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   ├── favicon.svg
│   └── robots.txt
└── src/
    ├── main.js                 # App bootstrap
    │
    ├── pages/
    │   └── home/
    │       ├── index.js        # Home page entry — imports only from its own components/
    │       └── components/
    │           └── Hero.js     # Markup + logic + <style> injection (fully self-contained)
    │
    ├── lib/
    │   ├── router.js
    │   ├── utils.js
    │   └── api.js
    │
    └── assets/
        ├── fonts/
        └── images/
```


**Notes**
- Each component.js injects its own <style> tag and renders its own HTML — zero external CSS files
- No shared/, no global.css — nothing crosses page boundaries
- pages/home/index.js only imports from its own components/ folder
- Images must have descriptive `alt` text. Decorative images use `alt=""`.
- Use semantic HTML elements (`<nav>`, `<main>`, `<button>`, `<header>`) before reaching for a `<div>`.
- Color contrast must meet WCAG AA (4.5:1 for body text, 3:1 for large text).
- Forms must have `<label>` elements associated with every input.



