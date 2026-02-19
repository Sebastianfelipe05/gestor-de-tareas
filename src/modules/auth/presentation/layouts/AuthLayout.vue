<template>
  <div class="min-h-screen grid lg:grid-cols-2">
    <!-- Panel izquierdo — branding -->
    <div class="hidden lg:flex flex-col justify-between bg-primary p-12 text-primary-content">
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 bg-primary-content/20 rounded-lg flex items-center justify-center text-xl">✓</div>
        <span class="font-bold text-lg">Gestor de Tareas</span>
      </div>
      <div>
        <blockquote class="text-2xl font-light leading-relaxed opacity-90">
          "La productividad no es hacer más cosas.<br/>Es hacer las cosas correctas."
        </blockquote>
      </div>
    </div>

    <!-- Panel derecho — formulario -->
    <div class="flex items-center justify-center p-8 bg-base-100">
      <div class="w-full max-w-sm">
        <!-- Logo mobile -->
        <div class="flex items-center gap-2 mb-10 lg:hidden">
          <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-content">✓</div>
          <span class="font-bold text-base">Gestor de Tareas</span>
        </div>

        <RouterView />
      </div>
    </div>
  </div>
</template>
