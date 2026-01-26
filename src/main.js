import { createApp } from 'vue'
import App from '@/App.vue'
import router from '@/router'
import WebFont from 'webfontloader'
import vuetify from './plugins/vuetify'
import '@/assets/styles/main.scss'

createApp(App)
    .use(router)
    .use(vuetify)
    .mount('#app')

WebFont.load({
    google: {
        families: ['Kanit:wght@300;400;500;700;800&display=swap']
    }
})