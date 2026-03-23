<template>
  <article class="live-preview-shell">
    <header class="live-preview-head">
      <h2>{{ fileName }}</h2>
    </header>

    <div class="live-preview-body">
      <iframe
        class="live-preview-frame"
        title="Selected HTML preview"
        
        :srcdoc="safeHtml"
      />
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  htmlContent: {
    type: String,
    default: ''
  },
  fileName: {
    type: String,
    default: 'HTML Preview'
  }
});

const safeHtml = computed(() => {
  if (props.htmlContent && props.htmlContent.trim().length > 0) {
    return props.htmlContent;
  }

  return `
<!doctype html>
<html>
  <head>
    <style>
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        font-family: Arial, sans-serif;
        color: #e5e7eb;
        background: #05070c;
      }
      .empty {
        padding: 1rem 1.25rem;
        border-radius: 0.6rem;
        border: 1px solid #334155;
        background: #0f172a;
      }
    </style>
  </head>
  <body>
    <div class="empty">No HTML content available for preview.</div>
  </body>
</html>
`;
});
</script>
