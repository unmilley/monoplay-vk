<template>
  <section class="mt-10 mx-4 space-y-3">
    <div class="border-dashed border">
      <div>Тебе реально помощь, нужна?</div>
      <div>Детский телефон доверия - <a href="tel:+88002000122" class="kbd">8-800-2000-122</a></div>
      <div>Взрослый сайт поддержки - <a href="https://krasnoeibeloe.ru/" class="kbd">Красное&Белое</a></div>
    </div>

    <p><Important /> Некоторые действия заблокированы <Mark text="специально" />, в целях оптимизации работы сервера</p>
  </section>
</template>

<script setup lang="ts">
const Important = defineComponent({
  props: { tip: { type: String, default: 'Важно' } },
  setup({ tip }) {
    return () =>
      h('span', { innerHTML: `<div class="tooltip" data-tip="${tip}"><span class="kbd select-none">!</span></div>:` })
  },
})

const Mark = defineComponent({
  props: { text: { type: String, required: true } },
  setup({ text }) {
    return () => h('span', { innerHTML: `<mark class="bg-primary/75 text-primary-content">${text}</mark>` })
  },
})
</script>
