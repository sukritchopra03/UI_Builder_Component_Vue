<template>
  <article class="lvp-shell">
    <header class="lvp-head">
      <h2>{{ resolvedTitle }}</h2>
    </header>

    <div class="lvp-body">
      <iframe
        class="lvp-frame"
        :title="resolvedTitle"
        :srcdoc="resolvedSrcdoc"
        :sandbox="sandbox || null"
        :allow="allow"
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
  title: {
    type: String,
    default: ''
  },
  fileName: {
    type: String,
    default: 'HTML Preview'
  },
  fallbackMessage: {
    type: String,
    default: 'No HTML content available for preview.'
  },
  allow: {
    type: String,
    default: ''
  },
  sandbox: {
    type: String,
    default: ''
  }
});

function normalizeHtmlInput(rawHtml) {
  if (!rawHtml) {
    return '';
  }

  let normalized = rawHtml.trim();

  // Allow users to paste markdown code fences without breaking preview.
  if (normalized.startsWith('```')) {
    normalized = normalized
      .replace(/^```[a-zA-Z]*\s*/, '')
      .replace(/\s*```$/, '')
      .trim();
  }

  // Handle accidental leading "html" token from copied snippets.
  normalized = normalized.replace(/^html\s+(?=<!doctype|<html)/i, '');

  return normalized;
}

const resolvedTitle = computed(() => props.title || props.fileName || 'Live Preview');

const resolvedSrcdoc = computed(() => {
  const normalizedContent = normalizeHtmlInput(props.htmlContent);

  if (normalizedContent.length > 0) {
    return normalizedContent;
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
    <div class="empty">${props.fallbackMessage}</div>
  </body>
</html>
`;
});
</script>

<style scoped>
.lvp-shell {
  width: 100%;
  border: 1px solid #cbd5e1;
  background: #080a12;
  min-height: min(76vh, 760px);
}

.lvp-head {
  border-bottom: 1px solid #334155;
  padding: 0.5rem 0.8rem;
}

.lvp-head h2 {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: #e2e8f0;
  text-transform: uppercase;
}

.lvp-body {
  padding: 0.6rem;
}

.lvp-frame {
  width: 100%;
  min-height: min(70vh, 700px);
  border: 1px solid #334155;
  background: #ffffff;
}

@media (max-width: 860px) {
  .lvp-frame {
    min-height: 63vh;
  }
}
</style>
