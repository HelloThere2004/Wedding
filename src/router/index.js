import { createRouter, createWebHistory } from 'vue-router';
import InvitationView from '../views/InvitationView.vue';
import AdminView from '../views/AdminView.vue';

const routes = [
  {
    path: '/',
    redirect: (to) => ({ path: '/nha-gai', query: to.query }),
  },
  {
    path: '/admin',
    name: 'admin',
    component: AdminView,
  },
  {
    path: '/:side(nha-gai|nha-trai)',
    name: 'invitation',
    component: InvitationView,
    props: true,
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/nha-gai',
  },
];

export default createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' };
  },
});