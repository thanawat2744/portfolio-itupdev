import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg'

export default createVuetify({
    icons: {
        defaultSet: 'mdi',
        aliases,
        sets: {
            mdi,
        },
    },
    theme: {
        defaultTheme: 'myTheme',
        themes: {
            myTheme: {
                dark: false,
                colors: {
                    black: '#000000',
                    dark: '#212121',
                    white: '#FFFFFF',
                    grey: '#6E6E6E',
                    orange: '#FF7E21',
                    transparent: '#FFFFFF00',
                },
            },
        },
    },
})