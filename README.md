#This project is created by Nisha Karamchandani, bearing Registration no- PCEA24CS304

# Front-End End-Term

## Project Description
This project contains the two practical scenarios from **Front-End End-Term 2 (Set B2)**, built exactly as the question paper asks. Each scenario is a separate page, and a simple home page links to both.

## Technologies Used
- HTML5
- CSS3 (Grid, position: fixed, hover, CSS variables)
- Vanilla JavaScript (loops, events, `classList`, `localStorage`)

No frameworks or external libraries are used.

## Scenario 1: Photo Gallery with Pop-up Viewer
A travel blog page called **Travel Gallery** with six tiles: Mountain, Beach, Forest, Desert, City and Lake. Gradient colours are used instead of photos, so no image files are needed.

- Each tile gets its own gradient through the HTML `style` attribute.
- The tiles sit in a **3-column CSS Grid** with rounded corners and bold white labels centred in each tile.
- A tile grows slightly (`transform: scale`) when the mouse is over it.
- The **lightbox** is a `div` with `position: fixed` that covers the whole screen with a semi-transparent black background. The class `hidden` hides it at the start.
- **JavaScript:** a `for` loop adds a click event to every tile. Clicking a tile copies its name and gradient into the big tile and removes the `hidden` class.
- The lightbox closes when the user clicks the **x** symbol, clicks the **dark area**, or presses the **Esc** key.

## Scenario 2: Dark Mode Toggle
A blog page with a top bar ("My Blog" and a **Dark mode** button) and two post cards.

- The colours are CSS variables (`--bg`, `--text`, `--card`, `--accent`) defined in `:root` for the light theme.
- `body.dark` gives the same variables new values for the dark theme.
- **JavaScript:** clicking the button runs `document.body.classList.toggle("dark")`, and the button text switches between "Dark mode" and "Light mode".
- The chosen theme is saved in `localStorage`. When the page opens or refreshes, the saved theme is applied, so it stays after the browser is closed and reopened.

## Folder Structure
```
frontend-endterm-set-b2/
├── index.html              (home page with two cards)
├── README.md
├── .gitignore
├── photo-gallery/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── dark-mode/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── outputs/
    ├── photo-gallery.png
    ├── photo-gallery-lightbox.png
    ├── dark-mode-light.png
    └── dark-mode-dark.png
```

## How to Run
No installation is needed.

1. Download or clone the repository.
2. Open `index.html` in any web browser (double-click it).
3. Click a card to open a scenario. You can also open `photo-gallery/index.html` or `dark-mode/index.html` directly.

## Screenshots / Output

**Scenario 1 - Gallery (mouse over the Beach tile)**

![Photo Gallery](outputs/photo-gallery.png)

**Scenario 1 - Lightbox (Forest tile clicked)**

![Photo Gallery Lightbox](outputs/photo-gallery-lightbox.png)

**Scenario 2 - Light theme (default)**

![Dark Mode - Light](outputs/dark-mode-light.png)

**Scenario 2 - Dark theme (after clicking the button)**

![Dark Mode - Dark](outputs/dark-mode-dark.png)

## GitHub Repository
https://github.com/nishakaram/frontend-endterm-set-b2
