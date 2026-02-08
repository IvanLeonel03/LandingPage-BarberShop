# La Barbería - Landing Page

Professional barbershop landing page built with semantic HTML, SCSS, and vanilla JavaScript.

## Features

- **Semantic HTML5** - Proper document structure with accessibility in mind
- **SCSS Architecture** - Modular, maintainable styles with variables, mixins, and functions
- **Mobile-First** - Responsive design starting from mobile devices
- **Clean JavaScript** - Vanilla JS for form handling and interactions
- **Functional Form** - Client-side validation with loading states and feedback

## Project Structure

```
LandingPage/
├── index.html          # Main HTML file
├── css/
│   └── main.css        # Compiled CSS (auto-generated)
├── scss/
│   ├── main.scss       # Main SCSS entry point
│   ├── abstracts/      # Variables, mixins, functions
│   ├── base/           # Reset, typography, utilities
│   ├── components/     # Buttons, cards, forms
│   ├── layout/         # Header, footer, sections
│   └── pages/          # Page-specific styles
├── js/
│   └── main.js         # Main JavaScript file
└── README.md           # This file
```

## Technologies

- **HTML5** - Semantic markup
- **SCSS** - CSS preprocessor with modular architecture
- **JavaScript (ES6+)** - Vanilla JavaScript
- **Google Fonts** - Playfair Display & Roboto

## Getting Started

### Prerequisites

- Node.js (for SCSS compilation)
- A code editor (VS Code recommended)

### Local Development

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd LandingPage
   ```

2. Install dependencies (for SCSS):
   ```bash
   npm install
   ```

3. Start development server with live reload:
   ```bash
   npx sass --watch scss/main.scss css/main.css
   ```

4. Open `index.html` in your browser

### Building for Production

Compile SCSS to minified CSS:
```bash
npx sass scss/main.scss css/main.css --style=compressed
```

## Deployment

### Vercel

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

Or connect your GitHub repository to Vercel for automatic deployments.

### Netlify

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Deploy:
   ```bash
   netlify deploy
   ```

Or connect your GitHub repository to Netlify for automatic deployments.

## Customization

### Colors

Edit [`scss/abstracts/_variables.scss`](scss/abstracts/_variables.scss) to customize:
- Primary and accent colors
- Typography settings
- Spacing scale
- Breakpoints

### Content

Edit [`index.html`](index.html) to update:
- Service descriptions and prices
- Contact information
- Testimonials

## License

This project is for portfolio purposes.

## Author

Created by Ivan Cañete
