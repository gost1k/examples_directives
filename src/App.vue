<script setup>
import { computed, ref } from "vue";

const count = ref(3);
const size = ref(18);
const thickness = ref(2);
const color = ref("#2563eb");
const textColor = ref("#ffffff");
const clean = ref(false);
const position = ref("top-right");

const badgeConfig = computed(() => ({
  value: count.value,
  color: color.value,
  textColor: textColor.value,
  size: size.value,
  thickness: thickness.value,
  clean: clean.value,
  max: 9,
  offset: [0, 0],
}));
</script>

<template>
  <main class="page">
    <header class="hero">
      <h1>v-badge directive demo</h1>
      <p>
        Arg = position, modifiers = view flags, value = config object or simple
        value.
      </p>
    </header>

    <section class="grid">
      <div class="card">
        <h2>Basic value</h2>
        <button class="btn" v-badge="count">Inbox</button>
      </div>

      <div class="card">
        <h2>Arg + modifiers + object</h2>
        <button class="btn" v-badge:bottom-left.outline.square="badgeConfig">
          Settings
        </button>
      </div>

      <div class="card">
        <h2>Dot modifier</h2>
        <span class="chip" v-badge:top-right.dot="{ color: '#22c55e' }">
          Online
        </span>
      </div>

      <div class="card">
        <h2>Static modifier</h2>
        <span class="chip" v-badge:top-right.static="{ value: 'new' }">
          Inline badge
        </span>
      </div>

      <div class="card">
        <h2>Dynamic arg</h2>
        <select v-model="position" class="select">
          <option value="top-right">top-right</option>
          <option value="top-left">top-left</option>
          <option value="bottom-right">bottom-right</option>
          <option value="bottom-left">bottom-left</option>
        </select>
        <button class="btn" v-badge:[position]="badgeConfig">
          Profile
        </button>
      </div>

      <div class="card">
        <h2>Clean + max</h2>
        <button class="btn" v-badge.clean="{ value: count, max: 9 }">
          Alerts
        </button>
      </div>
    </section>

    <section class="controls">
      <label>
        Count
        <input type="number" v-model.number="count" min="0" max="99" />
      </label>
      <label>
        Size
        <input type="number" v-model.number="size" min="10" max="36" />
      </label>
      <label>
        Thickness
        <input type="number" v-model.number="thickness" min="1" max="6" />
      </label>
      <label>
        Color
        <input type="color" v-model="color" />
      </label>
      <label>
        Text
        <input type="color" v-model="textColor" />
      </label>
      <label class="checkbox">
        <input type="checkbox" v-model="clean" />
        Clean (hide when empty/zero)
      </label>
    </section>
  </main>
</template>

<style scoped>
* {
  box-sizing: border-box;
}

.page {
  font-family: "Segoe UI", system-ui, sans-serif;
  color: #0f172a;
  background: #f8fafc;
  min-height: 100vh;
  padding: 32px;
}

.hero {
  margin-bottom: 24px;
}

.hero h1 {
  margin: 0 0 8px;
  font-size: 28px;
}

.hero p {
  margin: 0;
  color: #475569;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px;
  display: grid;
  gap: 12px;
}

.card h2 {
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #64748b;
  margin: 0;
}

.btn {
  border: none;
  background: #0f172a;
  color: #ffffff;
  padding: 10px 16px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 999px;
  background: #e2e8f0;
  font-weight: 600;
}

.select {
  border: 1px solid #cbd5f5;
  border-radius: 8px;
  padding: 6px 10px;
}

.controls {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 12px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px;
}

label {
  display: grid;
  gap: 6px;
  font-size: 12px;
  color: #475569;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

input,
select {
  font-size: 14px;
}

.checkbox {
  grid-auto-flow: column;
  align-items: center;
  justify-content: start;
  gap: 10px;
}
</style>
