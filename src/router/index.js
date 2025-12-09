import { createRouter, createWebHistory } from "vue-router";

import HomeView from "@/views/HomeView.vue";
import JobsView from "@/views/JobsView.vue";
import NotfoundView from "@/views/NotfoundView.vue";
import JobView from "@/views/JobView.vue";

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
            path:'/job/:id',
            component: JobView,
            name:'job'
        },
        {
            path: '/:catchAll(.*)',
            component: NotfoundView,
            name:'not-found'
        }
    ]
});

export default router;
