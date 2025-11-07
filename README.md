# React + Vite + Tailwind CSS Starter Pack

A modern, production-ready starter template for building React applications with Vite and Tailwind CSS, optimized for Bun runtime.

## 🚀 Features

- ⚡ **Vite** - Lightning-fast build tool and development server
- ⚛️ **React 18** - Latest React with hooks and concurrent features
- 🎨 **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- 🍞 **Bun** - Fast JavaScript runtime, bundler, and package manager
- 📦 **PostCSS** - CSS processing with autoprefixer
- 🔍 **ESLint** - Code linting and quality assurance
- 🎯 **Zero Configuration** - Everything is pre-configured and ready to use

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Bun** (v1.0 or higher) - [Install Bun](https://bun.sh/docs/installation)

To verify your installation:

```bash
bun --version
```

## 🛠️ Installation

1. **Clone or download this repository**

   ```bash
   git clone <your-repo-url>
   cd react-vite-tailwind-starter
   ```

2. **Install dependencies using Bun**

   ```bash
   bun install
   ```

   This will install all required dependencies including React, Vite, Tailwind CSS, and their peer dependencies.

## 🎮 Available Scripts

### Development

Start the development server:

```bash
bun run dev
```

The application will be available at `http://localhost:3000` (or the next available port).

### Build

Create a production build:

```bash
bun run build
```

The optimized production files will be generated in the `dist` directory.

### Preview

Preview the production build locally:

```bash
bun run preview
```

### Lint

Run ESLint to check code quality:

```bash
bun run lint
```

## 📁 Project Structure

```
react-vite-tailwind-starter/
├── public/                 # Static assets (if needed)
├── src/
│   ├── App.jsx            # Main application component
│   ├── main.jsx           # Application entry point
│   └── index.css          # Global styles with Tailwind directives
├── index.html             # HTML template
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── postcss.config.js      # PostCSS configuration
├── .eslintrc.cjs          # ESLint configuration
├── .gitignore             # Git ignore rules
├── package.json           # Project dependencies and scripts
└── README.md              # This file
```

## 🎨 Tailwind CSS Usage

This starter includes Tailwind CSS with a default configuration. You can customize it by editing `tailwind.config.js`.

### Example Usage

```jsx
function MyComponent() {
  return (
    <div className="bg-blue-500 text-white p-4 rounded-lg">
      <h1 className="text-2xl font-bold">Hello Tailwind!</h1>
    </div>
  )
}
```

### Customization

To customize Tailwind CSS:

1. Edit `tailwind.config.js` to add custom colors, fonts, or other theme extensions
2. Add custom CSS in `src/index.css` using `@layer` directives
3. Configure PostCSS plugins in `postcss.config.js` if needed

## 🔧 Configuration

### Vite Configuration

The Vite configuration (`vite.config.js`) includes:

- React plugin for JSX support
- Development server on port 3000
- Auto-open browser on dev server start

You can modify these settings according to your needs.

### Tailwind Configuration

The Tailwind configuration (`tailwind.config.js`) includes:

- Content paths for all JSX/TSX files
- Extendable theme configuration
- Plugin support

### ESLint Configuration

ESLint is configured with:

- React recommended rules
- React Hooks rules
- React Refresh plugin for HMR

## 📦 Adding Dependencies

### Using Bun

To add a new dependency:

```bash
bun add <package-name>
```

To add a development dependency:

```bash
bun add -d <package-name>
```

### Example: Adding React Router

```bash
bun add react-router-dom
```

## 🚀 Deployment

### Build for Production

1. Create a production build:

   ```bash
   bun run build
   ```

2. The `dist` folder will contain optimized production files.

### Deploy to Vercel

1. Install Vercel CLI (if not already installed):

   ```bash
   bun add -g vercel
   ```

2. Deploy:

   ```bash
   vercel
   ```

### Deploy to Netlify

1. Install Netlify CLI (if not already installed):

   ```bash
   bun add -g netlify-cli
   ```

2. Deploy:

   ```bash
   netlify deploy --prod
   ```

### Deploy to GitHub Pages

1. Install `gh-pages`:

   ```bash
   bun add -d gh-pages
   ```

2. Add deploy script to `package.json`:

   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

3. Deploy:

   ```bash
   bun run deploy
   ```

## 🐛 Troubleshooting

### Port Already in Use

If port 3000 is already in use, Vite will automatically try the next available port. You can also specify a custom port in `vite.config.js`:

```js
export default defineConfig({
  server: {
    port: 3001, // or any other port
  },
})
```

### Tailwind Styles Not Working

1. Ensure `@tailwind` directives are in `src/index.css`
2. Verify `tailwind.config.js` includes the correct content paths
3. Restart the development server

### Bun Installation Issues

If you encounter issues with Bun:

1. Update Bun to the latest version:

   ```bash
   bun upgrade
   ```

2. Clear Bun's cache:

   ```bash
   bun pm cache rm
   ```

## 📚 Learn More

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Bun Documentation](https://bun.sh/docs)
- [PostCSS Documentation](https://postcss.org/)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Vite](https://vitejs.dev/) for the amazing build tool
- [React](https://react.dev/) for the UI library
- [Tailwind CSS](https://tailwindcss.com/) for the CSS framework
- [Bun](https://bun.sh/) for the fast JavaScript runtime

## 💡 Tips

- Use React DevTools browser extension for debugging
- Enable Tailwind IntelliSense in VS Code for better autocomplete
- Use `bun run build --analyze` to analyze bundle size (if configured)
- Consider using React Router for multi-page applications
- Add TypeScript by renaming `.jsx` files to `.tsx` and installing TypeScript

## 🎯 Next Steps

1. **Add Routing**: Install React Router for navigation
2. **State Management**: Add Redux, Zustand, or Jotai if needed
3. **API Integration**: Set up Axios or Fetch for API calls
4. **Testing**: Add Vitest or React Testing Library
5. **TypeScript**: Migrate to TypeScript for type safety
6. **Component Library**: Integrate shadcn/ui, Material-UI, or Chakra UI

---

**Happy Coding! 🎉**
