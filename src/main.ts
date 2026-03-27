import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// 별도 CSS 파일 로드
import './assets/css/reset.css'
import './assets/css/layout.css'
import './assets/css/common.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
