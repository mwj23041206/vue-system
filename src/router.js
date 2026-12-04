import { createRouter, createWebHashHistory } from "vue-router";
import Login from "./components/Login.vue";
import Layout from "./components/Layout.vue";
import UserManage from "./components/UserManage.vue";
import CourseManage from './components/CourseManage.vue'

import ScoreManage from './components/ScoreManage.vue'

const router = createRouter({
    history: createWebHashHistory(),
    routes: [
        { path: '/login', component: Login },
        { 
            path: '/',
            component: Layout,
            redirect: '/user-manage',
            children: [
                { path: 'user-manage', component: UserManage },
                { path: 'course-manage', component: CourseManage }, 
                { path: 'score-manage', component: ScoreManage }    
            ]
        }
    ]
})

router.beforeEach((to, from, next) => {
    
    if (to.path !== '/login' && !sessionStorage.getItem('isLogin')) {
        next('/login')
    } else {
        next()
    }
})

export default router