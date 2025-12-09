import { createRouter, createWebHistory } from 'vue-router';

// CORRECTED PATHS: Pointing to '../Pages/' instead of '../components/pages/'
import Home from '../Pages/Home.vue';
import Products from '../Pages/Products.vue';
import About from '../Pages/About.vue';
import Contact from '../Pages/Contact.vue';

const routes = [
    { path: '/', component: Home, name: 'home' },
    { path: '/products', component: Products, name: 'products' },
    { path: '/about', component: About, name: 'about' },
    { path: '/contact', component: Contact, name: 'contact' },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;