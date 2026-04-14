<template>
  <div class="min-h-screen">
    <!-- Header -->
    <header class="bg-white/95 backdrop-blur-sm shadow-lg sticky top-0 z-50">
      <div class="container mx-auto px-4 py-6">
        <div class="text-center">
          <h1 class="text-4xl md:text-5xl font-bold bg-emerald-900 bg-clip-text text-transparent">
            📡 Guia de Status HTTP
          </h1>
          <!-- <p class="text-gray-600 mt-2 text-lg">Conheça todos os códigos de status e seus significados</p> -->
        </div>
      </div>
    </header>
    
    <!-- Main Content -->
    <main class="container mx-auto px-4 py-8">
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white mt-16 py-6">
      <div class="container mx-auto px-4 text-center">
        <p>© {{ Date.now().Date }} - Guia de Status HTTP | Desenvolvido com Vue.js + Tailwind CSS</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
</script>