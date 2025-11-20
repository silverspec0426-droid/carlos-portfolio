# Carlos Grullón Mota - Portfolio Website

A modern, responsive portfolio website built with React.js and Tailwind CSS.

## Features

- 🎨 Modern and clean design
- 📱 Fully responsive layout
- ⚡ Fast and optimized performance
- 🎯 Smooth scrolling navigation
- 💼 Professional sections: About, Skills, Experience, Projects, Contact
- 🌈 Beautiful gradient effects and animations

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Icons** - Icon library

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

**Note:** If you're using a VPN (like Astrill), the server is configured to work with VPN connections. The dev server will be accessible on both `localhost` and your network IP address.

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
Portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Troubleshooting

### VPN Compatibility (Astrill, etc.)

The project is configured to work with VPN connections. If you encounter issues:

1. **Server not starting**: The dev server is configured to bind to `0.0.0.0`, which allows connections through VPN interfaces.

2. **Connection issues**: Try accessing the server using:
   - `http://localhost:5173` (local)
   - `http://127.0.0.1:5173` (alternative local)
   - The network IP address shown in the terminal output

3. **Port conflicts**: If port 5173 is in use, Vite will automatically try the next available port. Check the terminal output for the actual port number.

4. **HMR (Hot Module Replacement) not working**: The HMR client port is configured to match the server port. If issues persist, try restarting the dev server.

## Customization

You can easily customize the portfolio by:

1. **Updating personal information**: Edit the components in `src/components/` to update your details
2. **Changing colors**: Modify the color scheme in `tailwind.config.js`
3. **Adding projects**: Update the projects array in `src/components/Projects.jsx`
4. **Modifying skills**: Edit the skills in `src/components/Skills.jsx`
5. **Updating experience**: Modify the experience data in `src/components/Experience.jsx`

## Contact Information

- **Email**: carlos0012010vegan@gmail.com
- **Phone**: +1 (829) 864-7008
- **LinkedIn**: [carlos-grullon-mota](https://www.linkedin.com/in/carlos-grullon-mota/)

## License

This project is open source and available under the MIT License.

