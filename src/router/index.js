import { createRouter, createWebHistory } from "vue-router";

import HomeView from "@/views/HomeView.vue";
import JobsView from "@/views/JobsView.vue";
import NotfoundView from "@/views/NotfoundView.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes:[
        {
            path:'/',
            component: HomeView,
            name: 'home',
        },
        {
            path:'/jobs',
            component: JobsView,
            name:'jobs'
        },
        {
            path: '/:catchAll(.*)',
            component: NotfoundView,
            name:'not-found'
        }
    ]
});

export default router;
