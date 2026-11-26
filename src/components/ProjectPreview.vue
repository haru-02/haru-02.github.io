<script setup lang="ts">
defineProps<{ image: string; projectId?: string }>()
</script>

<template>
  <div class="preview" :class="[projectId, { framed: projectId }]">
    <img :src="image" alt="" loading="lazy" />
  </div>
</template>

<style scoped>
.preview {
  position: relative;
  overflow: hidden;
  aspect-ratio: 1.96;
  background: #353039;
  border-radius: 13px;
}
.preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  display: block;
}
.wraiter {
  background:
    radial-gradient(ellipse at 85% 0, #686079, transparent 67%),
    linear-gradient(120deg, #48415a, #332e40);
}
.desert-monkey {
  background:
    radial-gradient(ellipse at 12% 9%, #84654f, transparent 65%),
    linear-gradient(120deg, #634b3b, #43352e);
}
.esbmc {
  background:
    radial-gradient(ellipse at 85% 0, #54726b, transparent 65%),
    linear-gradient(120deg, #425d58, #2d4441);
}
.paytm-lifeline {
  background:
    radial-gradient(ellipse at 85% 0, #547587, transparent 67%),
    linear-gradient(120deg, #405965, #283b48);
}
.framed::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(#27252c32 0.7px, transparent 0.9px);
  background-size: 5px 5px;
  opacity: 0.5;
}
.framed img {
  position: relative;
  width: 77%;
  height: auto;
  margin: 9% auto 0;
  border: 2px solid #ffefdf44;
  background: #18191b;
  border-radius: 8px;
  box-shadow: 0 12px 25px #20232350;
  transform: rotate(-3deg);
}
.desert-monkey img {
  transform: rotate(3deg);
}
.esbmc img {
  transform: rotate(-2deg);
}
</style>
