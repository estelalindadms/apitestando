<template>
  <div class="container py-4 bg-light rounded shadow-sm">
    <!-- Topo -->
    <div class="d-flex align-items-center mb-4">
      <button class="btn btn-link text-warning fw-bold fs-4" @click="$router.push('/')">Aiserve</button>
    </div>

    <!-- Ícone do carrinho no canto superior direito -->
    <div class="d-flex justify-content-end align-items-center mb-4">
      <button class="btn btn-light position-relative" @click="abrirModalCarrinho">
        <i class="bi bi-cart3" style="font-size: 1.6rem;"></i>
        <span v-if="carrinho.length" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark">
          {{ carrinho.length }}
        </span>
      </button>
    </div>

    <!-- Título e explicação -->
    <h1 class="text-center text-warning fw-bold mb-3">🚚 Serviço de Superfret</h1>
    <p class="text-center text-muted mb-5">
      Precisa transportar algo rápido e seguro? Nossos parceiros de superfret fazem entregas e mudanças com eficiência.
    </p>

    <!-- Lista estilo iFood -->
    <div class="row">
      <div class="col-md-4 mb-4" v-for="(empresa, index) in empresas" :key="index">
        <div class="card border-warning shadow-sm h-100">
          <img :src="empresa.img" class="card-img-top" alt="superfret">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title text-warning">{{ empresa.nome }}</h5>
            <p class="card-text flex-grow-1">{{ empresa.descricao }}</p>
            <p class="fw-bold">💲 R$ {{ empresa.preco }}</p>
            <button class="btn btn-warning w-100 mt-auto" @click="abrirModal(empresa)">Solicitar Serviço</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal (mesmo esquema) -->
    <div v-if="modalAtivo" class="modal fade show d-block" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content shadow-lg">
          <div class="modal-header">
            <h5 class="modal-title text-warning">Solicitar {{ empresaSelecionada.nome }}</h5>
            <button type="button" class="btn-close" @click="fecharModal"></button>
          </div>
          <div class="modal-body">
            <p>
              Serviço: <strong>{{ empresaSelecionada.nome }}</strong><br>
              Valor: <strong>R$ {{ empresaSelecionada.preco }}</strong>
            </p>
            <form @submit.prevent="confirmarPedido">
              <div class="mb-3">
                <label class="form-label">Endereço</label>
                <input v-model="pedido.endereco" type="text" class="form-control" required placeholder="Digite o endereço">
              </div>
              <div class="mb-3">
                <label class="form-label">Data</label>
                <input v-model="pedido.data" type="date" class="form-control" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Hora</label>
                <input v-model="pedido.hora" type="time" class="form-control" required>
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" @click="fecharModal">Cancelar</button>
                <button type="submit" class="btn btn-warning">Confirmar Pedido</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
    <div v-if="modalAtivo" class="modal-backdrop fade show"></div>

    <!-- Modal Carrinho de Compras -->
    <div class="modal fade" :class="{ 'show d-block': modalCarrinhoAberto }" tabindex="-1" @click.self="fecharModalCarrinho">
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title"><i class="bi bi-cart3 text-warning"></i> Carrinho de Compras</h5>
            <button type="button" class="btn-close" @click="fecharModalCarrinho"></button>
          </div>
          <div class="modal-body">
            <div v-if="carrinho.length === 0" class="text-center text-muted py-4">
              <i class="bi bi-cart-x" style="font-size: 2.5rem;"></i>
              <p class="mt-2">Seu carrinho está vazio.</p>
            </div>
            <div v-else>
              <table class="table align-middle">
                <thead>
                  <tr>
                    <th>Serviço</th>
                    <th>Endereço</th>
                    <th>Data</th>
                    <th>Hora</th>
                    <th>Valor</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(item, idx) in carrinho" :key="idx">
                    <td>{{ item.servico }}</td>
                    <td>{{ item.endereco }}</td>
                    <td>{{ item.data }}</td>
                    <td>{{ item.hora }}</td>
                    <td>R$ {{ item.preco }}</td>
                    <td>
                      <button class="btn btn-sm btn-outline-danger" @click="removerDoCarrinho(idx)">
                        <i class="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div class="text-end fw-bold">
                Total: R$ {{ totalCarrinho }}
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-warning" @click="fecharModalCarrinho">Fechar</button>
            <button class="btn btn-success" :disabled="!carrinho.length" @click="finalizarCompra">Finalizar Compra</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue';

export default {
  name: "Superfret",
  setup() {
    const empresas = [
      { nome: "TransExpress", descricao: "Entrega rápida de pequenos volumes.", preco: 35, img: "https://img.freepik.com/free-photo/delivery-man-with-box_23-2148865280.jpg" },
      { nome: "Mudança Rápida", descricao: "Pequenas mudanças residenciais com segurança.", preco: 90, img: "https://img.freepik.com/free-photo/moving-new-house-concept_23-2148728424.jpg" },
      { nome: "Frete Econômico", descricao: "O transporte mais barato e eficiente da região.", preco: 50, img: "https://img.freepik.com/free-photo/deliveryman-holding-box_23-2148176847.jpg" }
    ];
    const modalAtivo = ref(false);
    const modalCarrinhoAberto = ref(false);
    const empresaSelecionada = ref({});
    const pedido = ref({ endereco: "", data: "", hora: "" });
    const carrinho = ref([]);

    const carregarCarrinho = () => {
      carrinho.value = JSON.parse(localStorage.getItem("carrinho")) || [];
    };

    const abrirModalCarrinho = () => {
      carregarCarrinho();
      modalCarrinhoAberto.value = true;
      document.body.style.overflow = 'hidden';
    };

    const fecharModalCarrinho = () => {
      modalCarrinhoAberto.value = false;
      document.body.style.overflow = 'auto';
    };

    const abrirModal = (empresa) => {
      empresaSelecionada.value = empresa;
      modalAtivo.value = true;
      pedido.value = { endereco: "", data: "", hora: "" };
    };

    const fecharModal = () => {
      modalAtivo.value = false;
    };

    const confirmarPedido = () => {
      const novoPedido = {
        servico: empresaSelecionada.value.nome,
        preco: empresaSelecionada.value.preco,
        endereco: pedido.value.endereco,
        data: pedido.value.data,
        hora: pedido.value.hora
      };

      let carrinhoLocal = JSON.parse(localStorage.getItem("carrinho")) || [];
      carrinhoLocal.push(novoPedido);
      localStorage.setItem("carrinho", JSON.stringify(carrinhoLocal));

      alert(`✅ Pedido confirmado com ${empresaSelecionada.value.nome} por R$ ${empresaSelecionada.value.preco}`);
      fecharModal();
    };

    const removerDoCarrinho = (idx) => {
      carrinho.value.splice(idx, 1);
      localStorage.setItem("carrinho", JSON.stringify(carrinho.value));
    };

    const finalizarCompra = () => {
      alert('✅ Compra finalizada com sucesso!');
      carrinho.value = [];
      localStorage.removeItem("carrinho");
      fecharModalCarrinho();
    };

    const totalCarrinho = computed(() =>
      carrinho.value.reduce((total, item) => total + Number(item.preco), 0)
    );

    onMounted(() => {
      carregarCarrinho();
    });

    return {
      empresas,
      modalAtivo,
      modalCarrinhoAberto,
      empresaSelecionada,
      pedido,
      carrinho,
      abrirModal,
      fecharModal,
      confirmarPedido,
      abrirModalCarrinho,
      fecharModalCarrinho,
      removerDoCarrinho,
      finalizarCompra,
      totalCarrinho
    }
  }
}
</script>

<style scoped>
.container {
  max-width: 1200px;
}
.card {
  transition: transform 0.2s;
}
.card:hover {
  transform: scale(1.05);
}
.btn-danger {
  background-color: #dc3545;
  border-color: #dc3545;
}
.btn-danger:hover {
  background-color: #c82333;
  border-color: #bd2130;
}
.btn-warning {
  background-color: #ffc107;
  border-color: #ffc107;
}
.btn-warning:hover {
  background-color: #e0a800;
  border-color: #d39e00;
}
.modal-content {
  border-radius: 8px;
}
</style>
