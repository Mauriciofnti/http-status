<template>
  <div class="space-y-6 animate-fade-in">
    <!-- Barra de Busca -->
    <div class="bg-white rounded-xl shadow-lg p-6">
      <div class="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div class="flex-1 w-full">
          <label class="block text-gray-700 font-semibold mb-2">
            Buscar status
          </label>
          <div class="relative">
            <input
              v-model="termoBusca"
              type="text"
              placeholder="Busque por código (ex: 404) ou nome (ex: Not Found)..."
              class="w-full px-4 py-3 pl-12 pr-4 rounded-lg border-2 border-gray-300 focus:border-emerald-800 focus:outline-none transition-colors"
            >
            <span class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl">
              🔎
            </span>
            <button
              v-if="termoBusca"
              @click="termoBusca = ''"
              class="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              ✖️
            </button>
          </div>
          <p v-if="termoBusca" class="text-sm text-gray-500 mt-2">
            Encontrados {{ statusFiltrados.length }} resultado(s)
          </p>
        </div>

        <!-- Resultados da Busca em Destaque -->
        <div v-if="termoBusca && statusFiltrados.length === 1" class="md:w-64 bg-purple-50 rounded-lg p-3 text-center animate-slide-in">
          <p class="text-sm text-purple-600 font-semibold">🎯 Resultado exato!</p>
          <p class="text-xs text-gray-600">Clique no card para mais detalhes</p>
        </div>
      </div>
    </div>

    <!-- Filtros por Categoria -->
    <div class="bg-white rounded-xl shadow-lg p-6">
      <h2 class="text-gray-700 font-semibold mb-4">📂 Filtrar por categoria:</h2>
      <div class="flex flex-wrap gap-3">
        <button
          v-for="categoria in categorias"
          :key="categoria.id"
          @click="filtroAtivo = categoria.id"
          class="btn-filtro"
          :class="[
            filtroAtivo === categoria.id 
              ? `${categoria.bg} text-white border-transparent` 
              : `bg-white text-gray-700 border-${categoria.border.split('-')[1]}`
          ]"
          :style="filtroAtivo !== categoria.id ? { borderColor: categoria.cor } : {}"
        >
          {{ categoria.nome }}
        </button>
      </div>
    </div>

    <!-- Contador e Estatísticas -->
    <div class="bg-gradient-to-r from-emerald-900 to-black rounded-xl shadow-lg p-4 text-white">
      <div class="flex justify-between items-center">
        <div>
          <p class="text-sm opacity-90">Total de status</p>
          <p class="text-2xl font-bold">{{ statusFiltrados.length }}</p>
        </div>
        <div v-if="termoBusca">
          <p class="text-sm opacity-90">Buscando por</p>
          <p class="text-lg font-semibold">"{{ termoBusca }}"</p>
        </div>
        <div v-else>
          <p class="text-sm opacity-90">Categoria atual</p>
          <p class="text-lg font-semibold">{{ categoriaAtual }}</p>
        </div>
      </div>
    </div>

    <!-- Grid de Status -->
    <div v-if="statusFiltrados.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <div
        v-for="status in statusFiltrados"
        :key="status.codigo"
        @click="irParaDetalhe(status.codigo)"
        class="status-card group"
        :class="getClasseCategoria(status.categoria)"
      >
        <div class="p-5 bg-slate-00">
          <div class="flex justify-between items-start mb-3">
            <div class="text-3xl font-bold" :class="getTextColor(status.categoria)">
              {{ status.codigo }}
            </div>
            <div class="opacity-0 group-hover:opacity-100 transition-opacity">
              <span class="text-gray-400 text-sm">🔗 detalhes</span>
            </div>
          </div>
          
          <h3 class="text-xl font-semibold text-gray-800 mb-2">
            {{ status.nome }}
          </h3>
          
          <div class="mb-3">
            <span 
              class="inline-block px-3 py-1 rounded-full text-xs font-semibold"
              :class="getBadgeColor(status.categoria)"
            >
              {{ getNomeCategoria(status.categoria) }}
            </span>
          </div>
          
          <p class="text-gray-600 text-sm line-clamp-3">
            {{ status.descricao }}
          </p>

          <!-- Highlight da busca -->
          <div v-if="termoBusca" class="mt-3 text-xs text-purple-600">
            🔍 Match encontrado
          </div>
        </div>
      </div>
    </div>

    <!-- Mensagem quando não encontra resultados -->
    <div v-else class="bg-white rounded-xl shadow-lg p-12 text-center">
      <div class="text-6xl mb-4">🔍</div>
      <h3 class="text-2xl font-semibold text-gray-700 mb-2">Nenhum status encontrado</h3>
      <p class="text-gray-500 mb-4">
        Não encontramos nenhum status com "{{ termoBusca }}"
      </p>
      <button
        @click="limparBusca"
        class="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
      >
        Limpar busca
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { statusHttp, categorias } from '../data/statusHttp.js';

const router = useRouter();
const filtroAtivo = ref('todos');
const termoBusca = ref('');

const categoriaAtual = computed(() => {
  const cat = categorias.find(c => c.id === filtroAtivo.value);
  return cat ? cat.nome.split(' - ')[1] : 'Todos';
});

const statusFiltrados = computed(() => {
  let filtrados = statusHttp;
  
  // Aplicar filtro de categoria
  if (filtroAtivo.value !== 'todos') {
    filtrados = filtrados.filter(s => s.categoria === filtroAtivo.value);
  }
  
  // Aplicar busca
  if (termoBusca.value.trim()) {
    const busca = termoBusca.value.toLowerCase().trim();
    filtrados = filtrados.filter(s => 
      s.codigo.toString().includes(busca) ||
      s.nome.toLowerCase().includes(busca) ||
      s.descricao.toLowerCase().includes(busca)
    );
  }
  
  return filtrados;
});

const getNomeCategoria = (categoriaId) => {
  const categoria = categorias.find(c => c.id === categoriaId);
  return categoria ? categoria.nome.split(' - ')[1] : categoriaId;
};

const getClasseCategoria = (categoriaId) => {
  const classes = {
    informativo: 'border-cyan-500',
    sucesso: 'border-green-500',
    redirecionamento: 'border-yellow-500',
    'erro-cliente': 'border-orange-500',
    'erro-servidor': 'border-red-500'
  };
  return classes[categoriaId] || 'border-gray-500';
};

const getTextColor = (categoriaId) => {
  const cores = {
    informativo: 'text-cyan-600',
    sucesso: 'text-green-600',
    redirecionamento: 'text-yellow-600',
    'erro-cliente': 'text-orange-600',
    'erro-servidor': 'text-red-600'
  };
  return cores[categoriaId] || 'text-gray-600';
};

const getBadgeColor = (categoriaId) => {
  const cores = {
    informativo: 'bg-cyan-100 text-cyan-700',
    sucesso: 'bg-green-100 text-green-700',
    redirecionamento: 'bg-yellow-100 text-yellow-700',
    'erro-cliente': 'bg-orange-100 text-orange-700',
    'erro-servidor': 'bg-red-100 text-red-700'
  };
  return cores[categoriaId] || 'bg-gray-100 text-gray-700';
};

const irParaDetalhe = (codigo) => {
  router.push(`/status/${codigo}`);
};

const limparBusca = () => {
  termoBusca.value = '';
};
</script>

<style scoped>
.line-clamp-3 {
  max-height: calc(1.2em * 3); 
  overflow: hidden;
  position: relative;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.5s ease-in-out;
}

@keyframes slideIn {
  from {
    transform: translateX(-20px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.animate-slide-in {
  animation: slideIn 0.3s ease-out;
}
</style>