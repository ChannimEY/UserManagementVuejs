import { createRouter, createWebHistory } from "vue-router";
import Home from "../components/Home.vue";
import UserManagement from "../components/UserManagement.vue";
import UserDetail from "../components/UserDetail.vue";
import UserForm from "../components/UserForm.vue";


export const router = createRouter({
history: createWebHistory(),
routes: [
{ path: "/", component: Home },
{ path: "/users", component: UserManagement },
{ path: "/users/:id", component: UserDetail },
{ path: "/create", component: UserForm },
{ path: "/edit/:id", component: UserForm },
],
});