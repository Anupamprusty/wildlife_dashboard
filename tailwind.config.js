/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Premium Dark Theme Colors
                background: '#0a0a0a',
                surface: '#1a1a1a',
                primary: '#10b981', // Emerald 500
                secondary: '#3b82f6', // Blue 500
                accent: '#f59e0b', // Amber 500
                danger: '#ef4444', // Red 500
                text: '#e5e5e5',
                muted: '#a3a3a3',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
