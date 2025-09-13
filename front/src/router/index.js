import { createRouter, createWebHistory } from 'vue-router';
import Login from '../components/Login.vue';
import DepositWithdraw from '../components/DepositWithdraw.vue';
import Transaction from '../components/Transaction.vue';

const routes = [
  { path: '/', name: 'Login', component: Login },
  { path: '/deposit', name: 'DepositWithdraw', component: DepositWithdraw },
  { path: '/transaction', name: 'Transaction', component: Transaction },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
