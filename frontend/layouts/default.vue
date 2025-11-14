<template>
  <Header is-main />
  <!-- <AppToast /> -->
  <main class="flex flex-col mb-20 mt-12">
    <slot />
  </main>
  <Navigation is-main />
</template>

<script setup lang="ts"></script>
