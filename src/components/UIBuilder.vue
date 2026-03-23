<template>
  <teleport to="body">
    <div v-if="open" class="builder-overlay">
      <div class="builder-modal" role="dialog" aria-modal="true" aria-label="UI Builder Modal">
        <div class="overlay-topbar">
          <div class="slider-wrap">
            <label for="modeSlider">UI Builder Mode</label>
            <input id="modeSlider" v-model.number="mode" type="range" min="0" max="1" step="1" class="mode-slider" />
            <div class="mode-labels">
              <span :class="{ active: mode === 0 }">Chatbox</span>
              <span :class="{ active: mode === 1 }">Preview</span>
            </div>
          </div>
          <button class="close-cross-btn" type="button" aria-label="Close UI Builder" @click="$emit('close')">&times;</button>
        </div>

        <div class="overlay-content">
          <section v-show="mode === 0" class="chat-page">
            <div class="chat-oval">
              <h2>Paste HTML</h2>
              <textarea
                v-model="htmlInput"
                class="html-input"
                placeholder="Paste or type your HTML here..."
                spellcheck="false"
              />
              <button class="render-btn" type="button" @click="mode = 1">Render Screen</button>
            </div>
          </section>

          <section v-show="mode === 1" class="preview-page">
            <iframe
              class="preview-frame"
              title="HTML Preview"
              :srcdoc="htmlInput || fallbackMarkup"
            />
          </section>
        </div>
      </div>
    </div>
  </teleport>
</template>

<script setup>
import { ref } from 'vue';

defineProps({
  open: {
    type: Boolean,
    required: true
  }
});

defineEmits(['close']);

const mode = ref(0);
const htmlInput = ref('');

const fallbackMarkup = `
<!doctype html>
<html>
  <head>
    <style>
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        font-family: sans-serif;
        background: #f3f4f6;
        color: #111827;
      }
      .placeholder {
        padding: 1.4rem 1.8rem;
        border-radius: 0.75rem;
        border: 1px solid #d1d5db;
        background: #