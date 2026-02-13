/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                romantic: {
                    100: '#ffe4e6',
                    200: '#fecdd3',
                    500: '#f43f5e',
                    900: '#881337',
                }
            },
            fontFamily: {
                romantic: ['"Great Vibes"', 'cursive'],
                body: ['"Montserrat"', 'sans-serif'],
            },
            animation: {
                'sparkle': 'sparkle 2s ease-in-out infinite',
                'float': 'float 6s ease-in-out infinite',
                'blob': 'blob 7s infinite',
            },
            keyframes: {
                sparkle: {
                    '0%, 100%': { transform: 'scale(0.5)', opacity: '0.5' },
                    '50%': { transform: 'scale(1)', opacity: '1' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                blob: {
                    "0%": { transform: "translate(0px, 0px) scale(1)" },
                    "33%": { transform: "translate(30px, -50px) scale(1.1)" },
                    "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
                    "100%": { transform: "translate(0px, 0px) scale(1)" }
                }
            }
        },
    },
    plugins: [],
}
