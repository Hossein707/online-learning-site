/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'port-main-color': '#754ef9',
        'port-second-color': '#550186',
        'port-bg-color': '#764ef960',
        'port-white-color': '#fff',
        'port-black-color': '#000',
        'port-primary-text-color': '#ede5f4',
        'port-text-color': '#373737',
        'port-dark-bg': '#151515',
        'port-dark-bg2': '#212121',
        'port-dark-bg3': '#424242',
        'port-dark-bg4': '#e8e8e8',
        'port-dark-text': '#e0e0e0',
        'port-dark-text2': '#a0a0a0',

        'primary': '#289edb',
        'bg-primary': '#E9F3FC',
        'darkprimary': '#1a6991',
        'bg': '#f6f6f9',
        'dark': '#000',
        'dark-bg': '#151515',
        'dark-bg2': '#212121',
        'dark-bg3': '#424242',
        'dark-bg4': '#e8e8e8',
        'dark-text': '#e0e0e0',
        'dark-text2': '#a0a0a0',
        'dark-border': '#c1c1c1',
        'white': '#fff',
        'light-dark': '#383838',
        'black': '#222',
        'light': '#c2c2c2',
        'myred': '#ff0000',
        'border-color': '#c0bfbf',
        'tr-table-color': '#f2f2f2',
        'footer-bg': '#333',
        'light-black': '#5a5a5a',
        'light-white': '#ccc',
        'light-bg': '#f5f5f5',
        'light-bg2': '#e8e8e8',
        'light-bg3': '#a3a2a2',


      }
    },
  },
  plugins: [
    // function({addUtilities}){
    //   const active={
    //     ".active":{
    //       backgroundColor:""
    //     }
    //   }

    //   addUtilities(active,["hover"])
    // }
  ],
  darkMode: 'class',
}