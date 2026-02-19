/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#1E3A8A', // Deep Blue (Trust)
                accent: '#14B8A6', // Teal (Calm/Modern)
                success: '#16A34A', // Green (Clear Success)
                warning: '#F59E0B', // Amber (Noticeable)
                error: '#DC2626', // Red (Urgent)
                background: '#F9FAFB', // Soft Light Gray (Eye comfort)
                surface: '#FFFFFF', // Clean White
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            borderRadius: {
                DEFAULT: '1rem',
                '2xl': '1.5rem',
                '3xl': '2rem',
            },
            boxShadow: {
                'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
                'card': '0 10px 30px -5px rgba(30, 58, 138, 0.08)', // Blue-tinted shadow
            }
        },
    },
    plugins: [],
}
