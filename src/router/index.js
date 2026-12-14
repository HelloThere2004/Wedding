import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import InvitationView from '../views/InvitationView.vue';
import AdminView from '../views/AdminView.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/admin',
    name: 'admin',
    component: AdminView,
  },
  {
    path: '/nhagai',
    redirect: (to) => ({ path: '/nha-gai', query: to.query }),
  },
  {
    path: '/nhatrai',
    redirect: (to) => ({ path: '/nha-trai', query: to.query }),
  },
  {
    path: '/:side(nha-gai|nha-trai)',
    name: 'invitation',
    component: InvitationView,
    props: true,
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
];

export default createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' };
  },
});