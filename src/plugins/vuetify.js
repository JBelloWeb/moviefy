import { createVuetify } from 'vuetify'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'

export default createVuetify({
  icons: {
    defaultSet: 'mdi',
  },
  theme: {
    defaultTheme: 'dark',
    themes: {
      dark: {
        colors: {
          primary: '#E50914',
          secondary: '#1E1E2E',
          background: '#141414',
          surface: '#1E1E2E',
        },
      },
    },
  },
})
