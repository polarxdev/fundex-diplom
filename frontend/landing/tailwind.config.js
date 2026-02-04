/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Paths to your files
  ],
  theme: {
    extend: {
      // Animations for floating elements (e.g., in Welcome)
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-delay-2': 'float 6s ease-in-out infinite 2s',
        'float-delay-4': 'float 6s ease-in-out infinite 4s',
        floatCard: 'floatCard 4s ease-in-out infinite',
        'floatCard-delay-1.5': 'floatCard 4s ease-in-out infinite 1.5s',
        'floatCard-delay-2.5': 'floatCard 4s ease-in-out infinite 2.5s',
      },
      // Keyframes for animations
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        floatCard: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(2deg)' },
        },
      },
      // All colors in one section
      colors: {
        // Background
        dark: {
          background: '#0a0a14',
          'background-secondary': '#1a1a2e',
        },
        // Primary
        primary: {
          blue: '#667eea',
          purple: '#764ba2',
        },
        // Light
        light: {
          purple: '#a78bfa',
        },
        // Text
        white: {
          DEFAULT: '#fff',
          secondary: '#ffffff',
        },
        // Status
        success: {
          green: '#22c55e',
        },
        gray: '#9ca3af',
        // Opacity variants (use as bg-primary-blue-opacity-20)
        'primary-blue-opacity': {
          '15': 'rgba(102, 126, 234, 0.15)',
          '20': 'rgba(102, 126, 234, 0.2)',
          '25': 'rgba(102, 126, 234, 0.25)',
          '30': 'rgba(102, 126, 234, 0.3)',
          '40': 'rgba(102, 126, 234, 0.4)',
          '50': 'rgba(102, 126, 234, 0.5)',
          '60': 'rgba(102, 126, 234, 0.6)',
        },
        'primary-purple-opacity': {
          '15': 'rgba(118, 75, 162, 0.15)',
        },
        'white-opacity': {
          '05': 'rgba(255, 255, 255, 0.05)',
          '08': 'rgba(255, 255, 255, 0.08)',
          '10': 'rgba(255, 255, 255, 0.1)',
          '20': 'rgba(255, 255, 255, 0.2)',
          '40': 'rgba(255, 255, 255, 0.4)',
          '50': 'rgba(255, 255, 255, 0.5)',
          '70': 'rgba(255, 255, 255, 0.7)',
        },
        'success-green-opacity': {
          '20': 'rgba(34, 197, 94, 0.2)',
          '50': 'rgba(34, 197, 94, 0.5)',
        },
        'black-opacity': {
          '30': 'rgba(0, 0, 0, 0.3)',
          '70': 'rgba(0, 0, 0, 0.7)',
        },
        // Gradient start/end colors
        'pink-gradient': {
          start: '#f093fb',
          end: '#f5576c',
        },
        'cyan-gradient': {
          start: '#4facfe',
          end: '#00f2fe',
        },
      },
      // Gradients (use as bg-primary-gradient)
      backgroundImage: {
        'primary-gradient': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'background-gradient': 'linear-gradient(180deg, #0a0a14 0%, #1a1a2e 100%)',
        'background-gradient-reverse': 'linear-gradient(180deg, #1a1a2e 0%, #0a0a14 100%)',
        'radial-gradient': 'radial-gradient(circle at 20% 50%, rgba(102, 126, 234, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(118, 75, 162, 0.15) 0%, transparent 50%)',
        'radial-gradient-about': 'radial-gradient(circle at 50% 50%, rgba(102, 126, 234, 0.1) 0%, transparent 70%)',
        'radial-gradient-roadmap': 'radial-gradient(circle at 80% 20%, rgba(118, 75, 162, 0.15) 0%, transparent 50%)',
        'pink-gradient': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'cyan-gradient': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'primary-gradient-vertical': 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)',
        'primary-gradient-with-opacity': 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
      },
    },
  },
  plugins: [],
};