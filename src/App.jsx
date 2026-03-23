import { defineComponent, ref } from 'vue';
import UIBuilder from './components/UIBuilder.vue';

export default defineComponent({
  name: 'App',
  setup() {
    const builderOpen = ref(false);

    return () => (
      <main class="app-shell">
        <section class="launcher-card">
          <h1>UI Builder Demo</h1>
          <p>Click the button to open the UI Builder overlay.</p>
          <button class="open-builder-btn" onClick={() => (builderOpen.value = true)}>
            Open UI Builder
          </button>
        </section>

        <UIBuilder open={builderOpen.value} onClose={() => (builderOpen.value = false)} />
      </main>
    );
  }
});
