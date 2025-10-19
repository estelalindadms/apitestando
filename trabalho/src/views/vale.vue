<template>
  <div>
    <!-- Cabeçalho -->
    <div class="company-header">
      <button class="logo-name" @click="redirectToHome">
        <span>A</span>ISERVE COMPANY
      </button>
      <div class="search-container">
        <div class="top-bar d-flex align-items-center">
          <i class="bi bi-search me-2"></i>
          <input 
            type="text" 
            class="form-control border-0 bg-transparent" 
            placeholder="BUSQUE O SERVIÇO DO SEU INTERESSE"
          >
        </div>
      </div>
    </div>

    <!-- Banner Vale -->
    <div class="main-banner d-flex align-items-center justify-content-between flex-wrap">
      <div class="banner-text">
        <h1>Transformando recursos em desenvolvimento sustentável</h1>
        <p>
          A Vale conecta mineração, logística e inovação com responsabilidade ambiental.  
          Solicite serviços, conheça projetos e participe das nossas iniciativas.
        </p>
        <button class="btn-solicitar" @click="showModal = true">Solicitar Serviço</button>
      </div>
      <img 
        src="https://br.advfn.com/jornal/files/2015/08/vale.jpg" 
        alt="Vale"
      >
    </div>

    <!-- Serviços em Destaque -->
    <div class="servicos-destaque">
      <h2>Serviços em destaque</h2>
      <div class="cards-container">
        <div class="service-card">
          <img src="https://img.icons8.com/color/96/mining.png" alt="Mineração">
          <h3>Serviços de Mineração</h3>
          <p>Exploração sustentável e responsável de recursos minerais.</p>
        </div>
        <div class="service-card">
          <img src="https://img.icons8.com/color/96/delivery.png" alt="Logística">
          <h3>Logística e Transporte</h3>
          <p>Movimentação eficiente de produtos pelo Brasil e pelo mundo.</p>
        </div>
        <div class="service-card">
          <img src="https://img.icons8.com/color/96/consultation.png" alt="Consultoria">
          <h3>Consultoria Técnica</h3>
          <p>Suporte especializado em mineração, energia e engenharia.</p>
        </div>
        <div class="service-card">
          <img src="https://img.icons8.com/color/96/green-earth.png" alt="Sustentabilidade">
          <h3>Projetos de Sustentabilidade</h3>
          <p>Iniciativas voltadas ao meio ambiente e comunidades locais.</p>
        </div>
      </div>
    </div>

    <!-- Modal Solicitação -->
    <div class="modal fade" :class="{ 'show d-block': showModal }" v-show="showModal" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Solicitação de Serviço Vale</h5>
            <button type="button" class="btn-close" @click="showModal = false"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="submitForm">
              <div class="mb-3">
                <label class="form-label required-field">Tipo de serviço</label>
                <select class="form-select" v-model="form.servico" required>
                  <option value="">Selecione um serviço...</option>
                  <option value="mineracao">Serviços de Mineração</option>
                  <option value="logistica">Logística e Transporte</option>
                  <option value="consultoria">Consultoria Técnica</option>
                  <option value="sustentabilidade">Projetos de Sustentabilidade</option>
                  <option value="outro">Outro</option>
                </select>
              </div>
              <div class="mb-3">
                <label class="form-label">Data desejada</label>
                <input type="date" class="form-control" v-model="form.data">
              </div>
              <div class="mb-3">
                <label class="form-label required-field">Descrição</label>
                <textarea class="form-control" v-model="form.descricao" rows="5" required></textarea>
              </div>
              <button type="submit" class="btn-submit">Enviar Solicitação</button>
            </form>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-backdrop fade show" v-if="showModal"></div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const showModal = ref(false);
const form = ref({
  servico: '',
  data: '',
  descricao: ''
});

const submitForm = () => {
  let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
  carrinho.push({ ...form.value });
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
  alert('Solicitação adicionada ao carrinho!');
  showModal.value = false;
  form.value = { servico: '', data: '', descricao: '' };
};

const redirectToHome = () => {
  window.location.href = "tela-principal.html";
};
</script>

<style scoped>
body {
  background-color: #fdfdf5;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  margin: 0;
}

/* Cabeçalho */
.company-header {
  background-color: #f1f1f1;
  border-bottom: 1px solid #ddd;
  height: 85px;
  display: flex;
  align-items: center;
  padding: 0 20px;
}

.logo-name {
  font-weight: bold;
  font-size: 24px;
  padding: 8px 16px;
  color: #000;
  background: none;
  border: none;
  cursor: pointer;
}
.logo-name span { color: #fedd4c; }

.search-container { width: 50%; margin: 0 auto; }
.top-bar {
  border: 2px solid #fedd4c;
  border-radius: 30px;
  padding: 8px 15px;
  background-color: #fff;
}

/* Banner */
.main-banner {
  background: #f9f9e8;
  padding: 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
}
.main-banner h1 { font-size: 36px; color: #0F4D81; }
.main-banner p { font-size: 18px; margin-top: 10px; margin-bottom: 20px; }
.main-banner img {
  width: 40%;
  border-radius: 8px;
  min-width: 260px;
  max-width: 420px;
}
.banner-text {
  max-width: 500px;
}

/* Serviços */
.servicos-destaque {
  padding: 40px;
  background: #fffef6;
}
.servicos-destaque h2 {
  text-align: center;
  color: #0F4D81;
  margin-bottom: 30px;
}
.cards-container {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}
.service-card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  text-align: center;
  width: 250px;
  box-shadow: 0 3px 8px rgba(0,0,0,0.1);
}
.service-card img { width: 60px; margin-bottom: 15px; }
.service-card h3 { color: #0F4D81; }

/* Modal */
.required-field::after { content: " *"; color: red; }
.btn-submit {
  background-color: #0F4D81;
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 5px;
  width: 100%;
  font-size: 16px;
  font-weight: bold;
}
.btn-submit:hover { background: #0A3A6B; }

.btn-solicitar {
  background: #fedd4c;
  color: #0F4D81;
  font-weight: bold;
  border: none;
  padding: 12px 20px;
  border-radius: 5px;
  transition: background 0.3s;
}
.btn-solicitar:hover { background: #fbd606; }

.modal-backdrop { opacity: 0.5 !important; }

/* Responsivo */
@media (max-width: 991px) {
  .main-banner {
    flex-direction: column;
    text-align: center;
    gap: 24px;
  }
  .main-banner img {
    margin: 0 auto;
  }
  .banner-text {
    max-width: 100%;
  }
}
@media (max-width: 768px) {
  .search-container {
    width: 80%;
  }
  .main-banner {
    padding: 24px 10px;
  }
  .main-banner h1 {
    font-size: 24px;
  }
  .main-banner img {
    width: 80%;
    min-width: 180px;
  }
  .cards-container {
    flex-direction: column;
    align-items: center;
  }
  .service-card {
    width: 100%;
    max-width: 300px;
  }
}
</style>