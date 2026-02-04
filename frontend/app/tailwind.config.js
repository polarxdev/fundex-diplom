/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Пути к твоим файлам (адаптируй, если нужно)
  ],
  theme: {
    extend: {
      // Основные цвета (hex)
      colors: {
        // Фоны
        dark: {
          background: '#0a0a14', // darkBackground
          'background-secondary': '#1a1a2e', // darkBackgroundSecondary
        },
        // Основные цвета
        primary: {
          blue: '#667eea', // primaryBlue
          purple: '#764ba2', // primaryPurple
        },
        light: {
          purple: '#a78bfa', // lightPurple
        },
        // Текст
        white: {
          DEFAULT: '#fff', // white
          secondary: '#ffffff', // whiteSecondary
        },
        // Статусы
        success: {
          green: '#22c55e', // successGreen
        },
        gray: '#9ca3af', // gray
        // Старт/энд цвета градиентов
        'pink-gradient': {
          start: '#f093fb', // pinkGradientStart
          end: '#f5576c', // pinkGradientEnd
        },
        'cyan-gradient': {
          start: '#4facfe', // cyanGradientStart
          end: '#00f2fe', // cyanGradientEnd
        },
        // RGBA с opacity (ключи в кавычках для избежания ошибок)
        'primary-blue-opacity': {
          '15': 'rgba(102, 126, 234, 0.15)', // primaryBlueOpacity15
          '20': 'rgba(102, 126, 234, 0.2)', // primaryBlueOpacity20
          '25': 'rgba(102, 126, 234, 0.25)', // primaryBlueOpacity25
          '30': 'rgba(102, 126, 234, 0.3)', // primaryBlueOpacity30
          '40': 'rgba(102, 126, 234, 0.4)', // primaryBlueOpacity40
          '50': 'rgba(102, 126, 234, 0.5)', // primaryBlueOpacity50
          '60': 'rgba(102, 126, 234, 0.6)', // primaryBlueOpacity60
        },
        'primary-purple-opacity': {
          '15': 'rgba(118, 75, 162, 0.15)', // primaryPurpleOpacity15
        },
        'white-opacity': {
          '05': 'rgba(255, 255, 255, 0.05)', // whiteOpacity05
          '08': 'rgba(255, 255, 255, 0.08)', // whiteOpacity08
          '10': 'rgba(255, 255, 255, 0.1)', // whiteOpacity10
          '20': 'rgba(255, 255, 255, 0.2)', // whiteOpacity20
          '40': 'rgba(255, 255, 255, 0.4)', // whiteOpacity40
          '50': 'rgba(255, 255, 255, 0.5)', // whiteOpacity50
          '70': 'rgba(255, 255, 255, 0.7)', // whiteOpacity70
        },
        'primary-blue': '#4F46E5', // Используется для 'in-progress', градиентов
        'light-purple': '#A78BFA', // Используется для градиентов
        'success-green': '#10B981', // Используется для 'completed'
        'gray-text': '#D1D5DB', 
        'success-green-opacity': {
          '20': 'rgba(34, 197, 94, 0.2)', // successGreenOpacity20
          '50': 'rgba(34, 197, 94, 0.5)', // successGreenOpacity50
        },
        'black-opacity': {
          '30': 'rgba(0, 0, 0, 0.3)', // blackOpacity30
          '70': 'rgba(0, 0, 0, 0.7)', // blackOpacity70
        },
      },
      // Градиенты (используй как bg-primary-gradient)
      backgroundImage: {
        'primary-gradient': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', // primaryGradient
        'background-gradient': 'linear-gradient(180deg, #0a0a14 0%, #1a1a2e 100%)', // backgroundGradient
        'background-gradient-reverse': 'linear-gradient(180deg, #1a1a2e 0%, #0a0a14 100%)', // backgroundGradientReverse
        'radial-gradient': 'radial-gradient(circle at 20% 50%, rgba(102, 126, 234, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(118, 75, 162, 0.15) 0%, transparent 50%)', // radialGradient
        'pink-gradient': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', // pinkGradient
        'cyan-gradient': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', // cyanGradient
        'primary-gradient-with-opacity': 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)', // primaryGradientWithOpacity
      },
    },
  },
  plugins: [], // Добавь плагины, если нужно (например, daisyui)
};