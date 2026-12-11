import { createRouter, createWebHistory } from 'vue-router'
import CitiesView from '../views/CitiesView.vue'
import CitySpotsView from '../views/CitySpotsView.vue'
import SpotDetailView from '../views/SpotDetailView.vue'

const params = new URLSearchParams(window.location.search);
const redirect = params.get('redirect');
if (redirect && redirect.startsWith('/')) {
  window.history.replaceState(null, '', `/vue-city${redirect}`);
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/cities' },
    { path: '/cities', name: 'cities', component: CitiesView },
    { path: '/cities/:city', name: 'city-spots', component: CitySpotsView },
    { path: '/cities/:city/spots/:id', name: 'spot-detail', component: SpotDetailView }
  ]
})

export default router