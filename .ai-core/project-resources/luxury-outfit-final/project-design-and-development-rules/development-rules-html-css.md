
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
    │       ├── homepage.js        # Home page entry — imports only from its own components/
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


## Philosophy

This architecture enforces:

*   Isolation
*   Maintainability
*   Zero side effects
*   Scalable page modules
*   Predictable behavior
*   Accessibility-first design
    

## Component Architecture Rules

### Component Isolation (Strict Encapsulation)

Each component file:

*   Must render its own HTML
*   Must inject its own `<style>` tag
*   Must contain **100% of its CSS**
*   Must NOT import any CSS from anywhere
*   Must NOT rely on CSS variables defined elsewhere
*   Must NOT depend on global or component level styles
    
Example:

`/src/pages/home/components/Hero.js`  
→ Contains **all markup, logic, and CSS inside itself**

There is **zero external styling dependency**.

### No Cross-Page Coupling

*   No `shared/`
*   No `global.css`
*   No shared component folders
*   No cross-page component imports
*   No style inheritance between pages
    
Each page is a **self-contained application module**.

### Page-Level Import Rules

`pages/home/homepage.js`:

*   Can import ONLY from:
    
  ```

    ./components/
  ```  
    
*   Cannot import from:
    *   other pages
    *   other page components
    *   shared UI modules
        
Pages are isolated entry points.

### CSS Rules (Strict Mode)

Inside each component:
*   No CSS variables (`--color-primary`)
*   No external CSS files
*   No Tailwind / frameworks
*   No global selectors affecting outside DOM
*   No `* {}` resets
*   No `html`, `body` styling inside components
*   All styles must be locally scoped
    
Every CSS rule must serve only that component.

## Accessibility Rules (WCAG Required)

### Images
*   Informative images → Must include descriptive `alt`
*   Decorative images → Must use `alt=""`
*   No empty alt unless purely decorative
    
### Semantic HTML First
Always prefer semantic elements:
Use:
*   `<header>`
*   `<nav>`
*   `<main>`
*   `<section>`
*   `<article>`
*   `<button>`
*   `<footer>`
    
Avoid `<div>` unless no semantic alternative exists.

### Color Contrast Compliance

Must meet WCAG AA:
*   Body text → 4.5:1 contrast ratio minimum
*   Large text (18px+ or bold 14px+) → 3:1 minimum
    
No low-contrast aesthetic decisions allowed.

### Forms Accessibility
Every form control must have:

*   A `<label>`
*   Proper `for` and `id` association
*   Logical tab order
*   Clear error states
    
No placeholder-only labels.

## Library and Packages
- Always use pnpm package manager
    


