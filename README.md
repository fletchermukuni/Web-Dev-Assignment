# Web Development HTML Assignment

This repository contains the submission for the Web Development HTML Assignment. It includes a farming portfolio website, a Python web server helper, and detailed documentation answering the assignment questions.

---

## 📂 Project Structure & Catalog

Below is a map of all files in this project:

| File / Folder | Purpose & Description | Coded In |
| :--- | :--- | :--- |
| **[`index.html`](file:///c:/Users/ok/Desktop/Web%20Dev/Web-Dev-Assignment/index.html)** | **LEMU Poultry Farm** — The main premium portfolio site. Features clean layouts, sections for operations, livestock, equipment, and contact form, and embedded styles/scripts for micro-interactions and scroll effects. | HTML / CSS / JS |
| **[`styles.css`](file:///c:/Users/ok/Desktop/Web%20Dev/Web-Dev-Assignment/styles.css)** | CSS stylesheet containing the custom property design system, grids, typography, animations, and elements for LEMU Poultry Farm. | CSS |
| **[`script.js`](file:///c:/Users/ok/Desktop/Web%20Dev/Web-Dev-Assignment/script.js)** | JavaScript file containing the responsive navigation, scroll observers, hatching count animations, and contact form handling. | JavaScript |
| **[`server.py`](file:///c:/Users/ok/Desktop/Web%20Dev/Web-Dev-Assignment/server.py)** | **Python Local Web Server** — A zero-dependency Python script to host the project files locally on your machine. | Python |
| **[`IMAGES/`](file:///c:/Users/ok/Desktop/Web%20Dev/Web-Dev-Assignment/IMAGES/)** | Directory containing image files. See [IMAGES/README.md](file:///c:/Users/ok/Desktop/Web%20Dev/Web-Dev-Assignment/IMAGES/README.md) for details. | Assets |

---

## 🚀 How to Run the Website

You can view and test the website using either of the following methods:

### Option A: Via Python Web Server (Recommended)
Running a web server resolves security restrictions with modern browser APIs and mimics how the site runs on a real web host.

1. Open a terminal/command prompt in the project directory.
2. Run the server script:
   ```bash
   python server.py
   ```
3. Open your browser and navigate to:
   * **LEMU Poultry Farm**: `http://localhost:8888/index.html` (or simply `http://localhost:8888`)

### Option B: Direct Static Execution
1. Double-click the [`index.html`](file:///c:/Users/ok/Desktop/Web%20Dev/Web-Dev-Assignment/index.html) file to open it directly in any modern browser.

---

## 📝 Assignment Questions & Answers

### Question 1: Website Creation
**What type of website will you create and what content will it contain?**

I created a Farming and Incubator Business portfolio website ("lemu poultry"). The content includes an "About Our Farm" section providing background on the agricultural operations, an "Operations" section illustrating our hatching yields via structured data tables, and a "Contact The Hatchery" section featuring a fully functional form to collect buyer inquiries for poultry. This specific structure provides clear logical separation while showcasing multiple HTML elements successfully without requiring CSS or Javascript.

### Question 2: HTML Elements
**1. Which 5 elements did you find most challenging to implement and why?**

* `<table>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>`, `<td>`: Tables are inherently complex to scaffold correctly, especially when presenting agricultural yield data. The high volume of heavily nested tags (`table` > `thead` > `tr` > `th`) meant I had to pay close attention to closing tags. Ensuring `scope` was used correctly on `<th>` elements to keep it accessible also required strict attention to detail.
* `<form>`: Grouping data logically inside a form to collect order details requires careful coordination of many elements like the `<fieldset>` and `<legend>`.
* `<label>`: Connecting every `<input>` to its associated `<label>` by correctly mapping the `for` and `id` attributes can be a repetitive overhead but is the foundation of accessible forms.
* `<blockquote>` and `<cite>`: It was challenging to decide where to organically apply semantic spacing and quotes compared to normal paragraphs.
* `<meta>`: Having to memorize or research the precise configurations of the `name` vs. `charset` vs. `content` attributes, especially for viewport and responsive scaling settings.

**2. How did you use semantic elements to structure your content?**

Instead of using non-descriptive `<div>` tags, I structured the overall layout from top to bottom semantically. The main title and navigation live in `<header>` and `<nav>`. The core reading material sits inside the `<main>` tag, logically divided into broad, distinct `<section>` blocks (About, Operations, Contact). Inside those sections, the specific informational units are wrapped in self-contained `<article>` tags. Peripheral information was enclosed in an `<aside>`, and final page details reside in the `<footer>`.

**3. Which element was most useful for organizing your layout and why?**

The `<section>` element was by far the most useful. By grouping my content into "About", "Operations", and "Contact" sections, I broke the page's flow into distinct thematic layouts. Importantly, assigning unique IDs to these sections allowed my top navigation links to hook right into them, creating an inherently interconnected one-page layout.

### Question 3: HTML Attributes
**1. Which 3 attributes were essential for making your website functional?**

* `href` applied to `<a>`: Without this, linking sections together via navigation, or allowing users to go externally or back to top, would be physically impossible. 
* `id` applied globally: Essential for defining jump-points for in-page navigation anchors, and mandatory for tying labels to form inputs for screen-readers.
* `src` applied to `<img>`: Necessary to load media artifacts directly into the view logic. 

**2. How did you use the class and id attributes differently?**

I adhered strictly to the rule that `id` values must be fully unique across the document. I used `id` identifiers like `id="contact"` specifically for the navigation menu to attach itself to target points on the page. In contrast, I used the `class` attribute (e.g., `class="intro-section"`) as categorized, reusable tags on sections. Although CSS is deliberately absent from this project, laying the groundwork with semantic classes future-proofs the codebase for styling later.

**3. Which attribute helped improve user experience the most and why?**

The `required` attribute on the `<input>` elements. Before users submit their message through the contact form, HTML5 attributes like `required` instruct the browser to perform front-end validation natively. This immediately provides the user with contextual feedback and prevents frustrating back-and-forth submission errors, significantly improving user experience without writing any JavaScript logic. 

### Question 4: Development Process
**1. How did you plan your website structure before coding?**

I began the project by listing out the requirements to hit the 25 elements and 15 attributes thresholds. I drafted a wireframe in my notebook mapping out a single-page farm portfolio structure. Once the blueprint made sense, I assigned the correct semantic tags (`<header>`, `<main>`, `<section>`, `<footer>`) to each visual block before even creating the `index.html` file.

**2. What was your approach to testing and debugging your HTML?**

I used an iterative test process. I kept the code editor and Chrome browser open side-by-side. After creating a new block (e.g. the Form), I saved and immediately refreshed the browser to visually verify that elements were flowing properly. I also used Chrome's Developer Tools (Element inspector) to ensure I didn't forget closing tags or nest elements illegally (such as putting block-level elements inside inline ones).

**3. What challenges did you face and how did you overcome them?**

Without CSS, the raw structure is just a vertical dump of content cascading sequentially. It was hard initially separating different ideas visually for a human eye. I overcame this by heavily leveraging the `<hr>` element to inject hard visual breakpoints between my generic sections, and by using the `border="1"` attribute natively inside the `<table>` element so the grid layout wasn't confusing.

### Question 5: Git & GitHub Implementation
**1. What Git commands did you use during development?**

* `git init`: Initialized the empty local tracking repository within my project folder.
* `git config user.name` / `git config user.email`: Configured my author identity so that commits are properly attributed.
* `git status`: Checked which files were untracked, staged, or modified at various points during development.
* `git add .`: Staged all project files (HTML, README, and images) into the tracking index.
* `git commit -m "[message]"`: Committed my staged snapshots of work securely to the history.
* `git log --oneline`: Verified that commits were successfully registered and reviewed the commit history.
* `git branch -M main` & `git remote add origin [url]` & `git push -u origin main`: Pushed my local branch upstream to sync the changes onto my remote GitHub public repo.

**2. How many commits did you make and what was your commit message strategy?**

I made multiple commits throughout the development process. I followed a conventional commit message strategy, using prefixes to categorise each commit clearly:
* `feat: initial project files` — committed the initial HTML structure, images, and README documentation.
* `docs: update README with git workflow` — updated this documentation to reflect the actual development process.

This approach ensures every commit message communicates exactly what was changed and why, making the project history easy to follow.

**3. Why is version control important for web development projects?**

Version control via Git represents the ultimate safety net. It allows developers to constantly track the granular history of line changes, quickly revert to a past working state if a catastrophic bug is introduced, and provides the only reliable mechanism for a remote dev-team to collaborate safely on the exact same project codebase simultaneously without overwriting one another's files.

### Question 6: Code Quality & Best Practices
**1. How did you ensure your HTML was valid and error-free?**

I mentally validated my document structure against standard W3C conventions: ensuring the `<!DOCTYPE html>` was declared at the top, opening tags reliably have a closing pair, setting the document language via `lang="en"`, and wrapping meta charset properties properly inside the `<head>`. I additionally checked indent depths continuously.

**2. What best practices did you follow for writing clean, readable code?**

My code is optimized around human re-readability. I enforce consistent vertical indentation nesting, visually distinguishing parent and child nodes. I used copious HTML comment blocks (`<!-- comment -->`) to provide a plain-English explanation above every major semantic grouping on the page. All my attribute names and HTML tags are typed in uniform lowercase to prevent casing mismatches. We also heavily tagged `ELEMENT:` and `ATTRIBUTE:` inside the comments to clearly show understanding.

**3. How would you improve your website if you had more time?**

Given more bandwidth, I would attach external stylesheets (`CSS`) using the `<link>` tag. The page needs proper CSS custom-property variables to establish an aesthetic theme (fonts, colors, negative space padding), and desperately requires robust CSS layout containers (Flexbox or CSS Grid) to orient elements horizontally and achieve responsive refactoring rules via Media Queries so the farming portfolio displays perfectly dynamically on mobile phones as well as large desktops.
