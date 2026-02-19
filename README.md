# MD BADSHA GOLDER - React Portfolio

A modern, responsive portfolio website built with React for MD BADSHA GOLDER, a Frontend Developer specializing in the MERN stack.

## Features

- Responsive design that works on all devices
- Modern, clean aesthetic with professional color scheme
- Sections: Hero, About, Skills, Projects, and Contact
- Interactive elements with smooth animations
- Mobile-friendly navigation

## Sections

- **Hero**: Catchy headline with photo placeholder
- **About**: Brief introduction about the developer
- **Skills**: Visual tags for technical skills (HTML, CSS, JavaScript, React, Node.js, etc.)
- **Projects**: Grid of 3 project cards with tech stack
- **Contact**: Social media icons in footer

## Technologies Used

- React 18
- React DOM
- CSS3 (with Flexbox and Grid)
- Font Awesome for icons

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Color Scheme

- Primary: #2563eb (Blue)
- Secondary: #1e40af (Dark Blue)
- Accent: #3b82f6 (Light Blue)
- Text Primary: #1f2937 (Dark Gray)
- Text Secondary: #4b5563 (Medium Gray)
- Background Primary: #ffffff (White)
- Background Secondary: #f9fafb (Light Gray)

## Responsive Design

The portfolio is fully responsive and will adapt to different screen sizes:

- Desktop: Full layout with all sections visible
- Tablet: Adjusted spacing and sizing
- Mobile: Collapsed navigation menu and reflowed content

## Component Structure

```
src/
├── components/
│   ├── Navbar.js
│   ├── Hero.js
│   ├── About.js
│   ├── Skills.js
│   ├── Projects.js
│   └── Contact.js
├── App.js
├── App.css
├── index.js
└── index.css
```