/** @type {import('tailwindcss').Config} */
export default {
    content: ["./src/**/*.{html,js}", "index.html"],
    theme: {
        extend: {
            fontFamily: {
                'jost': ['Jost', 'sans-serif'],
                'young serif': ['Young Serif', 'serif']
            }
        },
    },
    plugins: [],
}