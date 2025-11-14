<template>
  <div class="form-control w-10/12 mt-4 mx-auto space-y-4">
    <label class="label cursor-pointer">
      <span class="label-text text-wrap">Изменить премиальный цвет</span>
      <div class="dropdown dropdown-bottom dropdown-end">
        <div tabindex="0" role="button" class="btn btn-ghost btn-outline btn-warning m-1">
          <Icon name="mingcute:palette-3-line" size="1.5rem" />
        </div>
        <div tabindex="0" class="dropdown-content z-[1] card card-compact w-64 p-2 shadow bg-base-200">
          <slot />
        </div>
      </div>
    </label>
  </div>
</template>
