# Caleb A. Amarh - Portfolio Website

A modern, responsive portfolio website built with HTML5, CSS3, and JavaScript.

## Features

- **Responsive Design**: Works on all devices (mobile, tablet, desktop).
- **Dark/Light Mode**: Automatic detection of system preference and manual toggle.
- **Smooth Scrolling**: Navigation links scroll smoothly to sections.
- **Scroll Animations**: Sections fade in as you scroll down.
- **Clean Codebase**: Organized structure with semantic HTML and CSS variables.

## Customization

### 1. Update Personal Information
Edit `index.html` to update your name, title, and bio in the Hero and About sections.

### 2. Add Your Projects
In `index.html`, locate the `#projects` section. Duplicate the `.project-card` article for each project you want to showcase.
Update the:
- Title (`.project-title`)
- Description (`.project-desc`)
- Links (`.project-links`)

### 3. Contact Form
The contact form is currently static. To make it functional, you can integrate a service like [Formspree](https://formspree.io/) or [Netlify Forms](https://docs.netlify.com/forms/setup/).
Simply update the `<form>` tag:
```html
<form action="YOUR_FORMSPREE_ENDPOINT" method="POST">
```

### 4. Images
The project cards currently use CSS gradients as placeholders. To add real images:
1. Save your project screenshots in an `assets` folder.
2. Replace `.project-image-placeholder` div with an `<img>` tag:
```html
<img src="assets/project-1.jpg" alt="Project Name" class="project-image">
```
3. Update `style.css` to style `.project-image` (e.g., width: 100%, object-fit: cover).

## Tech Stack
- HTML5
- CSS3 (Custom Properties, Flexbox, Grid)
- JavaScript (ES6+)

## License
MIT
