# 📟 Stack Data Structure Visualizer [LIFO_DECK]

An interactive, modern, retro-futuristic themed educational simulator designed for computer science teachers, students, and system operators to visually master the **Stack Data Structure**. 

The interface features an immersive **"Glitch Art" / Cyberpunk Terminal** visual style featuring raw monospaced fonts, neon cyan/magenta high contrast accents, custom simulated CRT scanline effects, synthetic sound generation via Web Audio API, real-time telemetry HUD dashboards, and live operations log.

---

## 🔍 What the App Does

The **Stack Data Structure Visualizer** is a single-screen, highly interactive learning tool that visualizes a vertical memory buffer of size **5** (Maximum Capacity). Users can:
1. **Push Elements**: Click on available memory sector chips (4, 7, 2, 9, 5, 3) to execute a `PUSH` operation, adding the element to the top of the stack with smooth slide-down transitions.
2. **Pop Elements**: Click `POP [EVACUATE]` to remove the top element with sliding and fade animations, demonstrating how data is removed from the top boundary first.
3. **Peek / Query Top**: Click `PEEK [QUERY_TOP]` to highlight and pulse the top boundary element, exposing its value without modifying the stack structure.
4. **Monitor Statistics HUD**: Observe live updates of the underlying stack array, current top element, total size with graphic load segments, minimum/maximum values, and active booleans for `isEmpty` and `isFull` boundaries.
5. **Analyze Console STDOUT Logs**: Inspect command-line-style step-by-step operation logs with automated millisecond timers to trace exactly what operations were performed.
6. **Customize Simulation**: Toggle retro CRT scanline overlays and neon animated grid background on or off.

---

## 🧠 Concepts Demonstrated

This app provides hands-on visual reinforcement of core computer science curriculum concepts:

*   **LIFO (Last In, First Out)**: The fundamental access pattern of stacks, visualized using color-coded vertical slots where only the top item is interactive.
*   **Core Stack Operations**:
    *   `PUSH`: Appends an element to the stack. *Time Complexity: O(1)*
    *   `POP`: Discharges the top element. *Time Complexity: O(1)*
    *   `PEEK`: Returns the value of the top element without mutating the stack. *Time Complexity: O(1)*
*   **Memory Boundary Safeguards**:
    *   **Stack Overflow**: Attempting to push into a full stack (capacity = 5) fires a critical error alert.
    *   **Stack Underflow**: Attempting to pop or peek from an empty stack fires an underflow alarm.
*   **Array Representation**: The telemetry dashboard displays the raw JavaScript array structure mapping directly to the physical vertical chamber layout.

---

## 📁 Files Included

This project is a completely static web app that requires **zero installation** or backend compilation:

1.  `index.html`: Contains the structural semantic HTML, core layout container rails, visual vertical chamber, controller console panel, live stats HUD, stdout logger, and educational explanation sections.
2.  `style.css`: Coordinates the retro-futuristic styling, neon colors (cyan vs magenta), custom animations (`popping`, `peeking`, CRT scanline patterns, screen-shake glitch triggers, and matrix background grids).
3.  `script.js`: Holds the client-side JavaScript engine managing the stack array, event bindings, math statistics calculations (min, max), DOM manipulation updates, and synthetic sound oscillators.
4.  `README.md`: Academic instructions and deployment manual.

---

## 🛠️ How Teachers Can Edit Disk Values

Educators can easily customize the visual simulator's disk configuration or add new elements by modifying two quick parts in the source code.

### Step 1: Edit the HTML Button Rack (`index.html`)
Open `index.html` and scroll down to the `#chipsRack` block. You can change the values or add new buttons.
```html
<div class="chips-rack" id="chipsRack">
  <!-- Replace the 'data-val' attribute with your preferred numerical value -->
  <button class="sector-chip color-1" data-val="12" id="chip-12">
    <span class="chip-hex">0x0C</span>
    <span class="chip-val">12</span>
  </button>
  ...
</div>
```

### Step 2: Register the styling metadata in JS (`script.js`)
Open `script.js` and edit the `chipConfig` dictionary at the top to map your custom values to color themes and hex codes:
```javascript
const chipConfig = {
  // Add your custom value mapping here:
  "12": { hex: "0x0C", colorClass: "color-1", rgb: "0, 243, 255" },
  "4": { hex: "0x04", colorClass: "color-1", rgb: "0, 243, 255" },
  ...
};
```

---

## 🚀 How to Deploy on GitHub Pages

Because the app consists entirely of pure, static HTML, CSS, and JS, deploying it to **GitHub Pages** is completely free, secure, and takes less than a minute!

### Method A: Quick Manual Drag-and-Drop (No Git Commands Needed)
1.  Go to your GitHub account and create a new repository (e.g., named `stack-data-visualizer`). Make it **Public**.
2.  Do not initialize with a README.
3.  Click the **"uploading an existing file"** link under the main setup header.
4.  Select and drag the 4 project files (`index.html`, `style.css`, `script.js`, `README.md`) from your local directory into the box.
5.  Click **"Commit changes"**.
6.  Go to the repository **Settings** tab.
7.  In the left sidebar, click **Pages** (under the "Code and automation" section).
8.  Under **Build and deployment**, set the Source to **"Deploy from a branch"**.
9.  Under **Branch**, select `main` (or `master`) and folder `/ (root)`. Click **Save**.
10. Wait 30 seconds, refresh the page, and your live URL will be shown at the top of the section (e.g., `https://username.github.io/stack-data-visualizer/`).

### Method B: Deploying via GitHub Desktop / Command Line
If you are using git locally, run the following terminal commands:
```bash
# Initialize git repository
git init

# Add all project files
git add index.html style.css script.js README.md

# Commit changes
git commit -m "feat: initial commit of stack visualizer"

# Create branch main
git branch -M main

# Link to your new GitHub repository (replace with your repository URL)
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git

# Push files
git push -u origin main
```
Once pushed, go to repository **Settings -> Pages** and enable it for the `main` branch root folder as described in Method A.
