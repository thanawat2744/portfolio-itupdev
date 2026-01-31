import { createApp } from 'vue'
import App from '@/App.vue'
import router from '@/router'

import WebFont from 'webfontloader'

import vuetify from '@/plugins/vuetify'

import '@/assets/styles/main.scss'
import '@/assets/styles/_default.scss'

const app = createApp(App)
app.use(router)
app.use(vuetify)
app.mount('#app')

WebFont.load({
    google: {
        families: ['Prompt:wght@300;400;500;600&display=swap']
    }
})