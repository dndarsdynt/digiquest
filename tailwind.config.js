/** Design tokens DigiQuest — diambil dari mockup: biru dominan, kuning untuk aksi utama, ungu untuk Cyberbullying. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Nunito', 'system-ui', 'sans-serif'] },
      colors: {
        brand: { 50: '#EEF5FF', 100: '#DCEAFF', 200: '#BBD6FF', 500: '#3F7BF0', 600: '#2F6BEA', 700: '#2459CC', 800: '#1D47A6' },
        ink: { DEFAULT: '#1B2A5E', soft: '#4A5A8C', mute: '#7D8BB5' },
        sun: { 100: '#FFF4CC', 400: '#FFC93C', 500: '#F5B400' },
        grape: { 100: '#EFE7FF', 500: '#8B5CF6', 600: '#7545E0' },
        mint: { 100: '#DDF8E8', 500: '#22B573', 600: '#179A60' },
        coral: { 100: '#FFE9E6', 500: '#F0625A' },
        cloud: { 50: '#F7FAFF', 100: '#EAF3FF' },
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(47,107,234,0.28)',
        lift: '0 14px 36px -14px rgba(27,42,94,0.35)',
      },
      borderRadius: { '4xl': '2rem' },
    },
  },
  plugins: [],
}
