<template>
    <div v-if="status" class="animate-fade-in">
        <!-- Botão Voltar -->
        <button @click="voltar"
            class="mb-6 px-6 py-3 bg-white rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2 group">
            <span class="text-xl group-hover:-translate-x-1 transition-transform">←</span>
            <span class="font-medium">Voltar para lista</span>
        </button>

        <!-- Card de Detalhes -->
        <div class="bg-white rounded-2xl shadow-xl overflow-hidden">
            <!-- Header com cor da categoria -->
            <div :class="getHeaderColor(status.categoria)" class="p-8 text-white">
                <div class="flex items-start justify-between flex-wrap gap-4">
                    <div>
                        <div class="text-6xl md:text-7xl font-bold mb-2">{{ status.codigo }}</div>
                        <h1 class="text-3xl md:text-4xl font-bold">{{ status.nome }}</h1>
                    </div>
                    <div :class="getBadgeColor(status.categoria)" class="px-4 py-2 rounded-full text-sm font-semibold">
                        {{ getNomeCategoria(status.categoria) }}
                    </div>
                </div>
            </div>

            <!-- Conteúdo -->
            <div class="p-8 space-y-6">
                <!-- Descrição Completa -->
                <div class="border-b border-gray-200 pb-6">
                    <h2 class="text-2xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <span>📖</span> Descrição completa
                    </h2>
                    <p class="text-gray-700 text-lg leading-relaxed">{{ status.descricao }}</p>
                </div>

                <!-- Informações Adicionais -->
                <div class="border-b border-gray-200 pb-6">
                    <h2 class="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <span>ℹ️</span> Informações adicionais
                    </h2>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div class="bg-gray-50 rounded-lg p-4">
                            <p class="text-sm text-gray-500 mb-1">Categoria</p>
                            <p class="text-lg font-semibold text-gray-800">{{ getNomeCategoriaCompleta(status.categoria)
                            }}</p>
                        </div>
                        <div class="bg-gray-50 rounded-lg p-4">
                            <p class="text-sm text-gray-500 mb-1">Código HTTP</p>
                            <p class="text-lg font-semibold text-gray-800">{{ status.codigo }}</p>
                        </div>
                        <div class="bg-gray-50 rounded-lg p-4">
                            <p class="text-sm text-gray-500 mb-1">Nome oficial</p>
                            <p class="text-lg font-semibold text-gray-800">{{ status.nome }}</p>
                        </div>
                        <div class="bg-gray-50 rounded-lg p-4">
                            <p class="text-sm text-gray-500 mb-1">Classe</p>
                            <p class="text-lg font-semibold text-gray-800">
                                {{ Math.floor(status.codigo / 100) }}xx
                            </p>
                        </div>
                    </div>
                </div>

                <!-- Dicas -->
                <div v-if="getDicasStatus(status)"
                    class="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border-l-4 border-yellow-500">
                    <h2 class="text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <span>💡</span> Dicas importantes
                    </h2>
                    <p class="text-gray-700">{{ getDicasStatus(status) }}</p>
                </div>

                <!-- Exemplos de Uso (para alguns status) -->
                <div v-if="getExemploUso(status)" class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
                    <h2 class="text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <span>🎯</span> Exemplo de uso
                    </h2>
                    <div class="relative">
                        <button @click="copiarExemplo"
                            class="absolute top-2 right-2 bg-gray-700 hover:bg-gray-800 text-white px-3 py-1 rounded-lg text-sm transition-colors z-10">
                            📋 Copiar
                        </button>
                        <pre
                            class="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm font-mono">{{ getExemploUso(status) }}</pre>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Status não encontrado -->
    <div v-else class="bg-white rounded-2xl shadow-xl p-12 text-center">
        <div class="text-8xl mb-6">😕</div>
        <h2 class="text-3xl font-bold text-gray-800 mb-3">Status não encontrado</h2>
        <p class="text-gray-600 mb-6">O código de status HTTP que você procura não está disponível.</p>
        <button @click="voltar"
            class="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
            Voltar para lista
        </button>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { statusHttp, categorias } from '../data/statusHttp.js';

const route = useRoute();
const router = useRouter();
const status = ref(null);

const getNomeCategoria = (categoriaId) => {
    const categoria = categorias.find(c => c.id === categoriaId);
    return categoria ? categoria.nome.split(' - ')[1] : categoriaId;
};

const getNomeCategoriaCompleta = (categoriaId) => {
    const categoria = categorias.find(c => c.id === categoriaId);
    return categoria ? categoria.nome : categoriaId;
};

const getHeaderColor = (categoriaId) => {
    const cores = {
        informativo: 'bg-gradient-to-r from-cyan-500 to-cyan-600',
        sucesso: 'bg-gradient-to-r from-green-500 to-green-600',
        redirecionamento: 'bg-gradient-to-r from-yellow-500 to-yellow-600',
        'erro-cliente': 'bg-gradient-to-r from-orange-500 to-orange-600',
        'erro-servidor': 'bg-gradient-to-r from-red-500 to-red-600'
    };
    return cores[categoriaId] || 'bg-gradient-to-r from-gray-500 to-gray-600';
};

const getBadgeColor = (categoriaId) => {
    const cores = {
        informativo: 'bg-cyan-700 text-white',
        sucesso: 'bg-green-700 text-white',
        redirecionamento: 'bg-yellow-700 text-white',
        'erro-cliente': 'bg-orange-700 text-white',
        'erro-servidor': 'bg-red-700 text-white'
    };
    return cores[categoriaId] || 'bg-gray-700 text-white';
};

const getExemploUso = (status) => {
    return status?.exemplo || null;
};

const getDicasStatus = (status) => {
    return status?.dica || "Este status é padrão HTTP. Consulte a documentação oficial para mais detalhes sobre seu uso específico.";
};

// Adicione esta função no script
const copiarExemplo = async () => {
    if (status.value?.exemplo) {
        try {
            await navigator.clipboard.writeText(status.value.exemplo);
            alert('✅ Exemplo copiado para a área de transferência!');
        } catch (err) {
            console.error('Erro ao copiar:', err);
            alert('❌ Não foi possível copiar o exemplo');
        }
    }
};

const voltar = () => {
    router.push('/');
};

onMounted(() => {
    const codigo = parseInt(route.params.codigo);
    const encontrado = statusHttp.find(s => s.codigo === codigo);
    status.value = encontrado;
});
</script>

<style scoped>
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
</style>