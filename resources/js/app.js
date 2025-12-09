import './bootstrap';
import '../css/app.css';

import { createApp } from 'vue';
import App from './App.vue';
import router from './router'; // This imports your router logic

// Create the app, use the router, and mount it to the div with id="app"
createApp(App)
    .use(router)
    .mount('#app');