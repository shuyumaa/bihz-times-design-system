import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import stylex from '@stylexjs/unplugin';

// StyleX compiles our own brand components only. Astryx ships prebuilt CSS.
export default defineConfig({
  plugins: [stylex.vite({devMode: 'full'}), react()],
});
