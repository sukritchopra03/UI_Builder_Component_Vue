import { computed, defineComponent, ref, resolveComponent } from "vue";

const htmlModules = import.meta.glob("/html/*.html", {
  eager: true,
  query: "?raw",
  import: "default",
});

const htmlTemplates = Object.entries(htmlModules)
  .map(([path, content]) => ({
    path,
    name: path.split("/").pop(),
    content,
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

export default defineComponent({
  name: "App",
  setup() {
    const selectedPath = ref(htmlTemplates[0]?.path || "");
    const selectedTemplate = computed(
      () =>
        htmlTemplates.find(
          (template) => template.path === selectedPath.value,
        ) || null,
    );
    const LivePreview = resolveComponent("LivePreview");

    return () => (
      <main class="app-shell">
        <section class="controls-panel">
          <h1>Live HTML Preview</h1>
          <p>Select a file from the dropdown to render it below.</p>
          <select
            class="html-dropdown"
            value={selectedPath.value}
            onChange={(event) => {
              selectedPath.value = event.target.value;
            }}
          >
            {htmlTemplates.map((template) => (
              <option value={template.path}>{template.name}</option>
            ))}
          </select>
        </section>

        <section class="preview-zone">
          {/* <LivePreview
            htmlContent={selectedTemplate.value?.content || ''}
            fileName={selectedTemplate.value?.name || 'No file selected'}
          /> */}
            <LivePreview
            htmlContent={selectedTemplate.value?.content || ''}
            fileName={selectedTemplate.value?.name || 'No file selected'}
          />
        </section>
      </main>
    );
  },
});
