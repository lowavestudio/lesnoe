import { resolve } from 'path'
import { defineConfig } from 'vite'
import fs from 'fs'

const pages = [
  'about', 'rooms', 'food', 'entertainment', 'health', 
  'semeyniy-otdih', 'sport', 'social-events', 'conf-and-sem', 
  'prices', 'gallery', 'map', 'booking', 'deals', 'partners', 
  'contacts', 'news'
]

const inputOptions = {
  main: resolve(__dirname, 'index.html'),
}

pages.forEach(page => {
  if (fs.existsSync(resolve(__dirname, page, 'index.html'))) {
    inputOptions[page] = resolve(__dirname, page, 'index.html')
  }
})

export default defineConfig({
  base: '/lesnoe/',
  build: {
    rollupOptions: {
      input: inputOptions
    }
  }
})
