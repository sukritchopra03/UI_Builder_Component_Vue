import { createApp } from 'vue';
import App from './App.jsx';
import LivePreview from './components/LivePreview.vue';
import './style.css';

const app = createApp(App);
app.component('LivePreview', LivePreview);
app.mount('#app');
