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
            placeholder="Busque o serviço do seu interesse"
          >
        </div>
      </div>
    </div>

    <!-- Banner Coca-Cola -->
    <div class="main-banner d-flex align-items-center justify-content-between flex-wrap">
      <div class="banner-text">
        <h1>Refresque seu momento com Coca-Cola</h1>
        <p>
          Conecte-se com experiências, eventos e serviços exclusivos da Coca-Cola.  
          Solicite serviços, conheça nossas iniciativas e aproveite cada gole!
        </p>
        <button class="btn-solicitar" @click="showModal = true">Solicitar Serviço</button>
      </div>
      <img 
        src="https://i0.wp.com/www.downloadfonts.io/wp-content/uploads/2021/09/Coca-Cola-Logo-Font.jpg?fit=1000%2C566&ssl=1" 
        alt="Coca-Cola"
      >
    </div>

    <!-- Serviços em Destaque -->
    <div class="servicos-destaque">
      <h2>Serviços em destaque</h2>
      <div class="cards-container">
        <div class="service-card">
          <img src="https://img.icons8.com/color/96/delivery.png" alt="Entrega">
          <h3>Entrega de Produtos</h3>
          <p>Receba Coca-Cola gelada diretamente em sua casa ou empresa.</p>
        </div>
        <div class="service-card">
          <img src="https://img.icons8.com/color/96/conference.png" alt="Eventos">
          <h3>Serviço para Eventos</h3>
          <p>Garanta Coca-Cola em festas, shows e encontros corporativos.</p>
        </div>
        <div class="service-card">
          <img src="https://img.icons8.com/color/96/money-bag.png" alt="Patrocínio">
          <h3>Patrocínio</h3>
          <p>Conte com a Coca-Cola como parceira em seu projeto ou evento.</p>
        </div>
      </div>
    </div>

    <!-- Modal Solicitação -->
    <div class="modal fade" :class="{ 'show d-block': showModal }" v-show="showModal" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Solicitação de Serviço Coca-Cola</h5>
            <button type="button" class="btn-close" @click="showModal = false"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="submitForm">
              <div class="mb-3">
                <label class="form-label required-field">Tipo de serviço</label>
                <select class="form-select" v-model="form.servico" required>
                  <option value="">Selecione um serviço...</option>
                  <option value="entrega">Entrega de Produtos</option>
                  <option value="evento">Serviço para Eventos</option>
                  <option value="patrocinio">Patrocínio</option>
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
  alert('Solicitação enviada com sucesso!');
  showModal.value = false;
  form.value = { servico: '', data: '', descricao: '' };
};

const redirectToHome = () => {
  window.location.href = "tela-principal.html";
};
</script>

<style scoped>
body {
  background-color: #fff8f8;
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
.logo-name span { color: #F40009; }

/* Busca */
.search-container { width: 50%; margin: 0 auto; }
.top-bar {
  border: 2px solid #f40009;
  border-radius: 30px;
  padding: 8px 15px;
  background-color: #fff;
}

/* Banner */
.main-banner {
  background: #ffecec;
  padding: 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
}
.main-banner h1 { font-size: 36px; color: #F40009; }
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
  background: #fff5f5;
}
.servicos-destaque h2 {
  text-align: center;
  color: #F40009;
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
  width: 280px;
  box-shadow: 0 3px 8px rgba(0,0,0,0.1);
}
.service-card img { width: 60px; margin-bottom: 15px; }
.service-card h3 { color: #F40009; }

/* Modal */
.required-field::after { content: " *"; color: red; }
.btn-submit {
  background-color: #F40009;
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 5px;
  width: 100%;
  font-size: 16px;
  font-weight: bold;
}
.btn-submit:hover { background: #c00; }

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