/** @type {import('tailwindcss').Config} */
// Design tokens for BOLT Coaching Classes — education + energy theme.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette
        royal: {
          DEFAULT: '#0B1E5B', // Deep Royal Blue — trust, knowledge
          900: '#06133D',
          800: '#0B1E5B',
          700: '#13297A',
          600: '#1E3A9E',
        },
        bolt: {
          DEFAULT: '#FFD600', // Electric Yellow — the "BOLT" energy
          400: '#FFE14D',
          600: '#E6C000',
        },
        crimson: '#E63946', // Urgency banners, admission tags
        ink: '#1A1A2E', // Charcoal body text
        mist: '#FAFBFF', // Soft off-white background
      },
      fontFamily: {
        // Headings vs body — wired via @fontsource-free Google fonts in index.html
        heading: ['Poppins', 'Montserrat', 'system-ui', 'sans-serif'],
        body: ['Inter', '"Open Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(255, 214, 0, 0.35)',
        'glow-sm': '0 0 18px rgba(255, 214, 0, 0.45)',
        card: '0 10px 40px -12px rgba(11, 30, 91, 0.25)',
        'card-hover': '0 24px 60px -16px rgba(11, 30, 91, 0.35)',
      },
      backgroundImage: {
        'royal-gradient':
          'radial-gradient(1200px 600px at 80% -10%, #1E3A9E 0%, transparent 55%), linear-gradient(160deg, #06133D 0%, #0B1E5B 55%, #13297A 100%)',
        'mist-gradient':
          'radial-gradient(900px 500px at 100% 0%, rgba(30,58,158,0.08) 0%, transparent 60%), linear-gradient(180deg, #FAFBFF 0%, #F2F5FF 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseRing: {
          '0%': { boxShadow: '0 0 0 0 rgba(255,214,0,0.6)' },
          '70%': { boxShadow: '0 0 0 12px rgba(255,214,0,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(255,214,0,0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        strike: {
          '0%': { opacity: '0', transform: 'scaleY(0) translateY(-40px)' },
          '10%': { opacity: '1' },
          '20%': { opacity: '0.2' },
          '30%': { opacity: '1' },
          '45%': { opacity: '0.9', transform: 'scaleY(1) translateY(0)' },
          '100%': { opacity: '0', transform: 'scaleY(1) translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        pulseRing: 'pulseRing 2s infinite',
        marquee: 'marquee 22s linear infinite',
        float: 'float 5s ease-in-out infinite',
        'float-slow': 'float 7s ease-in-out infinite',
        gradientShift: 'gradientShift 8s ease infinite',
        strike: 'strike 1.6s ease-out forwards',
      },
    },
  },
  plugins: [],
};
