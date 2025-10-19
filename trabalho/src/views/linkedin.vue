<template>
  <div class="linkedin-bg">
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg navbar-light bg-light sticky-top shadow-sm py-2">
      <div class="container-fluid">
        <button class="logo-name btn p-0 me-3" @click="redirectToHome">
          <span>A</span>ISERVE COMPANY
        </button>
        <form class="d-none d-md-flex flex-grow-1 mx-3">
          <div class="input-group search-box">
            <span class="input-group-text bg-white border-0">
              <i class="bi bi-search"></i>
            </span>
            <input type="text" class="form-control border-0" placeholder="Busque o serviço do seu interesse">
          </div>
        </form>
        <button class="btn btn-light position-relative ms-auto" @click="abrirModalCarrinho">
          <i class="bi bi-cart3" style="font-size: 1.6rem;"></i>
          <span v-if="carrinho.length" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark">
            {{ carrinho.length }}
          </span>
        </button>
      </div>
    </nav>

    <!-- Banner principal -->
    <section class="banner-section d-flex align-items-center justify-content-center flex-column flex-md-row">
      <div class="banner-text text-center text-md-start mb-4 mb-md-0">
        <h1 class="display-5 fw-bold mb-3">Impulsione sua carreira com o LinkedIn</h1>
        <p class="lead mb-4">
          Conecte-se com oportunidades, encontre talentos, faça networking e contrate serviços profissionais para sua empresa ou carreira.
        </p>
        <button class="btn btn-servico btn-lg px-4" @click="showModal = true">
          Solicitar Serviço
        </button>
      </div>
      <div class="banner-img ms-md-5">
        <img 
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80"
          alt="Profissional LinkedIn"
          class="img-fluid rounded shadow"
        >
      </div>
    </section>

    <!-- Produtos/Serviços em destaque -->
    <section class="container my-5">
      <h2 class="mb-4 text-center fw-bold">Serviços em destaque</h2>
      <div class="row g-4">
        <div class="col-12 col-md-4" v-for="servico in servicos" :key="servico.nome">
          <div class="card h-100 shadow-sm border-0">
            <img :src="servico.img" class="card-img-top" :alt="servico.nome">
            <div class="card-body d-flex flex-column">
              <h5 class="card-title fw-bold">{{ servico.nome }}</h5>
              <p class="card-text flex-grow-1">{{ servico.descricao }}</p>
              <div class="d-flex justify-content-between align-items-center mt-3">
                <span class="fw-bold text-success">R$ {{ servico.preco }}</span>
                <button class="btn btn-outline-primary" @click="solicitarServico(servico)">
                  Adicionar ao carrinho
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Modal de Solicitação de Serviço -->
    <div class="modal fade" :class="{ 'show d-block': showModal }" v-show="showModal" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Solicitação de Serviço</h5>
            <button type="button" class="btn-close" @click="showModal = false"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="submitForm">
              <div class="mb-3">
                <label class="form-label required-field">Tipo de serviço</label>
                <select class="form-select" v-model="form.servico" required>
                  <option value="">Selecione um serviço...</option>
                  <option v-for="s in servicos" :key="s.nome" :value="s.nome">{{ s.nome }}</option>
                  <option value="outro">Outro</option>
                </select>
              </div>
              <div class="mb-3">
                <label class="form-label">Data desejada</label>
                <input type="date" class="form-control" v-model="form.data">
              </div>
              <div class="mb-3">
                <label class="form-label required-field">Descrição do serviço</label>
                <textarea class="form-control" v-model="form.descricao" rows="5" required></textarea>
              </div>
              <button type="submit" class="btn-submit">ENVIAR SOLICITAÇÃO</button>
            </form>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-backdrop fade show" v-if="showModal"></div>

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
    <div class="modal-backdrop fade show" v-if="modalCarrinhoAberto"></div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';

const showModal = ref(false);
const form = ref({
  servico: '',
  data: '',
  descricao: ''
});

// Serviços em destaque
const servicos = ref([
  {
    nome: "Recrutamento Profissional",
    descricao: "Encontre os melhores talentos para sua empresa com nosso serviço de recrutamento especializado.",
    preco: 250,
    img: "https://images.unsplash.com/photo-1515168833906-d2a3b82b3029?auto=format&fit=crop&w=400&q=80"
  },
  {
    nome: "Consultoria de Carreira",
    descricao: "Receba orientação personalizada para impulsionar sua carreira e conquistar novas oportunidades.",
    preco: 180,
    img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80"
  },
  {
    nome: "Treinamento LinkedIn",
    descricao: "Aprenda a usar o LinkedIn de forma estratégica para networking, marketing pessoal e negócios.",
    preco: 120,
    img: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80"
  }
]);

// Carrinho de compras
const modalCarrinhoAberto = ref(false);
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

const submitForm = () => {
  alert('Solicitação enviada com sucesso!');
  showModal.value = false;
  form.value = { servico: '', data: '', descricao: '' };
};

const solicitarServico = (servico) => {
  // Simula adicionar ao carrinho
  const novoPedido = {
    servico: servico.nome,
    preco: servico.preco,
    endereco: "Não informado",
    data: "",
    hora: ""
  };
  let carrinhoAtual = JSON.parse(localStorage.getItem("carrinho")) || [];
  carrinhoAtual.push(novoPedido);
  localStorage.setItem("carrinho", JSON.stringify(carrinhoAtual));
  carregarCarrinho();
  alert(`✅ ${servico.nome} adicionado ao carrinho!`);
};

const redirectToHome = () => {
  window.location.href = "TelaInicial.vue";
};
</script>

<style scoped>
.linkedin-bg {
  min-height: 100vh;
  background-color: rgb(235, 240, 167);
  width: 100%;
}

/* Navbar */
.logo-name {
  font-family: 'Georgia', serif;
  font-weight: bold;
  font-size: 24px;
  color: #000;
  background: none;
  border: none;
  cursor: pointer;
}
.logo-name span {
  color: #fce220;
}
.search-box {
  border-radius: 30px;
  box-shadow: 0 2px 8px #f7d56333;
  overflow: hidden;
}
.search-box input:focus {
  box-shadow: none;
}

/* Banner */
.banner-section {
  background: linear-gradient(90deg, #fffbe6 60%, #f7d56322 100%);
  min-height: 340px;
  padding: 40px 0 30px 0;
  gap: 40px;
}
.banner-text h1 {
  color: #1d1d1d;
}
.banner-img img {
  max-width: 340px;
  min-width: 220px;
  border-radius: 16px;
  box-shadow: 0 4px 24px #f7d56344;
}

/* Cards de serviço */
.card {
  border-radius: 16px;
  transition: box-shadow 0.2s;
}
.card:hover {
  box-shadow: 0 8px 32px #f7d56355;
}
.card-img-top {
  border-radius: 16px 16px 0 0;
  height: 180px;
  object-fit: cover;
}

/* Botões */
.btn-servico {
  background-color: #f7d563;
  font-weight: bold;
  border: none;
  padding: 12px 32px;
  border-radius: 8px;
  font-size: 1.1rem;
  box-shadow: 0 2px 8px #f7d56333;
}
.btn-servico:hover {
  background-color: #fbd606;
}
.btn-outline-primary {
  border-radius: 8px;
  font-weight: 600;
}

/* Modal */
.btn-submit {
  background-color: #ea5252;
  color: black;
  border: none;
  padding: 12px 20px;
  border-radius: 5px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
  transition: background-color 0.3s;
}
.btn-submit:hover {
  background-color: #b61616;
}
.modal-content {
  border: 2px solid #f7c800;
  box-shadow: 0 10px 25px rgba(0,0,0,0.15);
}
.modal-header,
.modal-footer {
  background-color: #fffdf3;
  border-color: #f7c800;
}
.required-field::after {
  content: " *";
  color: red;
}

/* Carrinho badge */
.btn .badge {
  font-size: 0.8rem;
  padding: 0.35em 0.6em;
}

/* Responsivo */
@media (max-width: 991px) {
  .banner-section {
    flex-direction: column;
    text-align: center;
    gap: 24px;
  }
  .banner-img img {
    margin: 0 auto;
  }
}
@media (max-width: 768px) {
  .search-box {
    width: 100%;
  }
  .banner-section {
    padding: 24px 0 10px 0;
  }
  .card-img-top {
    height: 140px;
  }
  .banner-text h1 {
    font-size: 1.7rem;
  }
}
</style>