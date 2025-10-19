<template>
  <div class="container">
    <!-- Lado esquerdo -->
    <div class="left">
      <div class="logo">🤖</div>
      <h1>AISERVE COMPANY</h1>
      <p>Soluções inteligentes para o seu negócio</p>
      <div class="box">
        Transformando o futuro com tecnologia de ponta e soluções inovadoras.
      </div>
    </div>

    <!-- Lado direito -->
    <div class="right">
      <!-- Botão de tema -->
      <button class="theme-toggle" @click="alternarTema" :title="tema === 'light' ? 'Modo escuro' : 'Modo claro'">
        <span v-if="tema === 'light'">🌙</span>
        <span v-else>☀️</span>
      </button>

      <!-- Botões de navegação -->
      <div class="nav-buttons">
        <button :class="{ active: modo === 'login' }" @click="modo = 'login'">
          <i class="bi bi-box-arrow-in-right me-1"></i> Login
        </button>
        <button :class="{ active: modo === 'cadastro' }" @click="modo = 'cadastro'">
          <i class="bi bi-person-plus me-1"></i> Cadastro
        </button>
      </div>

      <!-- Login -->
      <div class="form-box animate__animated animate__fadeIn" v-if="modo === 'login'">
        <h2>Bem-vindo de volta!</h2>
        <label for="loginUsuario">Usuário ou E-mail</label>
        <div class="input-icon">
          <i class="bi bi-person"></i>
          <input id="loginUsuario" type="text" v-model="loginUsuario" placeholder="Seu usuário ou e-mail" autocomplete="username">
        </div>
        <label for="loginSenha">Senha</label>
        <div class="input-icon">
          <i class="bi bi-lock"></i>
          <input
            id="loginSenha"
            :type="mostrarSenhaLogin ? 'text' : 'password'"
            v-model="loginSenha"
            placeholder="********"
            autocomplete="current-password"
          >
          <i class="bi" :class="mostrarSenhaLogin ? 'bi-eye-slash' : 'bi-eye'" @click="mostrarSenhaLogin = !mostrarSenhaLogin" title="Mostrar/ocultar senha"></i>
        </div>

        <div class="checkbox">
          <label><input type="checkbox" v-model="lembrarMe"> Lembrar-me</label>
          <a href="#" @click.prevent="abrirRecuperar">Esqueceu a senha?</a>
        </div>

        <div class="error" v-if="loginErro">{{ loginErro }}</div>
        <button class="btn-primary" @click="entrar" :disabled="loading">
          <i class="bi bi-box-arrow-in-right me-1"></i> 
          {{ loading ? 'Entrando...' : 'Entrar' }}
        </button>
      </div>

      <!-- Cadastro -->
      <div class="form-box animate__animated animate__fadeIn" v-if="modo === 'cadastro'">
        <h2>Crie sua conta</h2>
        <label for="cadastroNome">Nome</label>
        <div class="input-icon">
          <i class="bi bi-person"></i>
          <input id="cadastroNome" type="text" v-model="cadastroNome" placeholder="Seu nome">
        </div>
        <label for="cadastroEmail">Email</label>
        <div class="input-icon">
          <i class="bi bi-envelope"></i>
          <input id="cadastroEmail" type="email" v-model="cadastroEmail" placeholder="seu@email.com" @blur="verificarEmailExistente">
        </div>
        <div v-if="emailVerificando" class="checking-message">Verificando email...</div>
        <div v-if="emailExistente" class="error">Este email já está cadastrado!</div>
        
        <label for="cadastroSenha">Senha</label>
        <div class="input-icon">
          <i class="bi bi-lock"></i>
          <input
            id="cadastroSenha"
            :type="mostrarSenhaCadastro ? 'text' : 'password'"
            v-model="cadastroSenha"
            placeholder="********"
            autocomplete="new-password"
          >
          <i class="bi" :class="mostrarSenhaCadastro ? 'bi-eye-slash' : 'bi-eye'" @click="mostrarSenhaCadastro = !mostrarSenhaCadastro" title="Mostrar/ocultar senha"></i>
        </div>
        <label for="cadastroConfirmar">Confirmar senha</label>
        <div class="input-icon">
          <i class="bi bi-lock-fill"></i>
          <input
            id="cadastroConfirmar"
            :type="mostrarSenhaCadastro ? 'text' : 'password'"
            v-model="cadastroConfirmar"
            placeholder="********"
            autocomplete="new-password"
          >
        </div>

        <div class="error" v-if="cadastroErro">{{ cadastroErro }}</div>
        <button class="btn-primary" @click="cadastrar" :disabled="loading || emailExistente">
          <i class="bi bi-person-plus me-1"></i> 
          {{ loading ? 'Cadastrando...' : 'Cadastrar' }}
        </button>
      </div>

      <!-- Recuperação -->
      <div class="form-box animate__animated animate__fadeIn" v-if="modo === 'recuperar'">
        <h2>Recuperar Senha</h2>
        <div class="input-icon">
          <i class="bi bi-person"></i>
          <input type="text" v-model="recuperarUsuario" placeholder="Digite seu usuário ou e-mail">
        </div>
        <button class="btn-primary" @click="enviarRecuperacao">
          <i class="bi bi-envelope-arrow-up me-1"></i> Enviar
        </button>
        <button class="btn-secondary" @click="modo = 'login'">Cancelar</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import userservice from '../service/userservice'

const router = useRouter()

const modo = ref('login')
const loginUsuario = ref('')
const loginSenha = ref('')
const loginErro = ref('')
const lembrarMe = ref(false)
const mostrarSenhaLogin = ref(false)
const mostrarSenhaCadastro = ref(false)

const cadastroNome = ref('')
const cadastroEmail = ref('')
const cadastroSenha = ref('')
const cadastroConfirmar = ref('')
const cadastroErro = ref('')

const recuperarUsuario = ref('')
const tema = ref('light')
const loading = ref(false)
const emailVerificando = ref(false)
const emailExistente = ref(false)

// Detecta tema inicial
if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  tema.value = 'dark'
}

watchEffect(() => {
  document.body.classList.toggle('dark-mode', tema.value === 'dark')
})

// Verificar se email já existe
const verificarEmailExistente = async () => {
  if (!cadastroEmail.value) return
  
  emailVerificando.value = true
  emailExistente.value = false
  
  try {
    const response = await userservice.verificarEmailExistente(cadastroEmail.value)
    emailExistente.value = response.data && response.data.length > 0
  } catch (error) {
    console.error('Erro ao verificar email:', error)
    // Em caso de erro, não marca como existente para permitir tentativa
    emailExistente.value = false
  } finally {
    emailVerificando.value = false
  }
}

const entrar = async () => {
  loginErro.value = ''
  loading.value = true

  try {
    // Buscar todos os usuários
    const response = await userservice.buscarUsers()
    const usuarios = response.data || []
    
    // Encontrar usuário pelo nome/email e senha
    const usuario = usuarios.find(u =>
      (u.nome === loginUsuario.value || u.email === loginUsuario.value) &&
      u.senha === loginSenha.value
    )

    if (usuario) {
      // Salvar dados do usuário logado
      localStorage.setItem('usuarioLogado', JSON.stringify(usuario))
      if (lembrarMe.value) {
        localStorage.setItem('lembrarUsuario', loginUsuario.value)
      } else {
        localStorage.removeItem('lembrarUsuario')
      }
      alert(`Login bem-sucedido! Bem-vindo, ${usuario.nome}`)
      router.push('/home')
    } else {
      loginErro.value = 'Usuário ou senha incorretos!'
    }
  } catch (error) {
    console.error('Erro no login:', error)
    loginErro.value = 'Erro ao conectar com o servidor. Tente novamente.'
    
    // Fallback para localStorage
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || []
    const usuario = usuarios.find(u =>
      (u.nome === loginUsuario.value || u.email === loginUsuario.value) &&
      u.senha === loginSenha.value
    )
    
    if (usuario) {
      localStorage.setItem('usuarioLogado', JSON.stringify(usuario))
      if (lembrarMe.value) {
        localStorage.setItem('lembrarUsuario', loginUsuario.value)
      } else {
        localStorage.removeItem('lembrarUsuario')
      }
      alert(`Login bem-sucedido! Bem-vindo, ${usuario.nome} (offline)`)
      router.push('/home')
    } else {
      loginErro.value = 'Usuário ou senha incorretos!'
    }
  } finally {
    loading.value = false
  }
}

// Preenche usuário se marcado "lembrar-me"
if (localStorage.getItem('lembrarUsuario')) {
  loginUsuario.value = localStorage.getItem('lembrarUsuario')
  lembrarMe.value = true
}

const cadastrar = async () => {
  cadastroErro.value = ''
  
  // Validações
  if (!cadastroNome.value || !cadastroEmail.value || !cadastroSenha.value || !cadastroConfirmar.value) {
    cadastroErro.value = 'Preencha todos os campos!'
    return
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cadastroEmail.value)) {
    cadastroErro.value = 'E-mail inválido!'
    return
  }
  if (cadastroSenha.value.length < 6) {
    cadastroErro.value = 'A senha deve ter pelo menos 6 caracteres!'
    return
  }
  if (cadastroSenha.value !== cadastroConfirmar.value) {
    cadastroErro.value = 'As senhas não coincidem!'
    return
  }
  if (emailExistente.value) {
    cadastroErro.value = 'Este e-mail já está cadastrado!'
    return
  }

  loading.value = true

  try {
    // Verificar novamente se o email existe (double check)
    const emailCheck = await userservice.verificarEmailExistente(cadastroEmail.value)
    if (emailCheck.data && emailCheck.data.length > 0) {
      cadastroErro.value = 'Este e-mail já está cadastrado!'
      emailExistente.value = true
      loading.value = false
      return
    }

    // Criar usuário no MockAPI
    const userData = {
      nome: cadastroNome.value,
      email: cadastroEmail.value,
      senha: cadastroSenha.value,
      criadoEm: new Date().toISOString(),
      ativo: true
    }

    const response = await userservice.criarUser(userData)
    const novoUsuario = response.data

    alert(`Cadastro realizado com sucesso! Bem-vindo, ${novoUsuario.nome}`)
    
    // Limpar formulário
    cadastroNome.value = ''
    cadastroEmail.value = ''
    cadastroSenha.value = ''
    cadastroConfirmar.value = ''
    emailExistente.value = false
    
    // Mudar para modo login
    modo.value = 'login'

  } catch (error) {
    console.error('Erro no cadastro:', error)
    
    if (error.response && error.response.status === 400) {
      cadastroErro.value = 'Dados inválidos para cadastro.'
    } else if (error.response && error.response.status === 409) {
      cadastroErro.value = 'Este e-mail já está cadastrado!'
      emailExistente.value = true
    } else {
      cadastroErro.value = 'Erro ao realizar cadastro. Tente novamente.'
      
      // Fallback para localStorage
      const usuarios = JSON.parse(localStorage.getItem('usuarios')) || []
      if (usuarios.some(u => u.email === cadastroEmail.value)) {
        cadastroErro.value = 'Este e-mail já está cadastrado!'
        loading.value = false
        return
      }
      
      usuarios.push({
        id: Date.now().toString(),
        nome: cadastroNome.value,
        email: cadastroEmail.value,
        senha: cadastroSenha.value,
        criadoEm: new Date().toISOString(),
        ativo: true
      })
      
      localStorage.setItem('usuarios', JSON.stringify(usuarios))
      alert('Cadastro realizado com sucesso! (offline)')
      
      // Limpar formulário
      cadastroNome.value = ''
      cadastroEmail.value = ''
      cadastroSenha.value = ''
      cadastroConfirmar.value = ''
      emailExistente.value = false
      
      modo.value = 'login'
    }
  } finally {
    loading.value = false
  }
}

const abrirRecuperar = () => {
  modo.value = 'recuperar'
}

const enviarRecuperacao = () => {
  if (!recuperarUsuario.value) {
    alert('Digite seu usuário ou e-mail!')
    return
  }
  alert(`Um link de recuperação foi enviado para: ${recuperarUsuario.value}`)
  modo.value = 'login'
}

const alternarTema = () => {
  tema.value = tema.value === 'light' ? 'dark' : 'light'
}
</script>

<style scoped>
@import "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css";
@import "https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css";

.container {
  display: flex;
  height: 100vh;
  background: linear-gradient(135deg, #ffd400, #ff8c00);
}

/* Lado esquerdo */
.left {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #fff;
  padding: 40px;
  text-align: center;
  background: linear-gradient(120deg, #ffd400 60%, #ff8c00 100%);
  box-shadow: 0 0 40px #ffb30033;
}
.left h1 {
  margin: 20px 0 10px;
  font-size: 2.5rem;
  letter-spacing: 1px;
  font-weight: bold;
}
.left p {
  margin: 0;
  font-size: 1.2rem;
}
.left .box {
  margin-top: 20px;
  background: rgba(255, 255, 255, 0.18);
  padding: 15px 25px;
  border-radius: 12px;
  backdrop-filter: blur(8px);
  font-size: 1.1rem;
  font-weight: 500;
  box-shadow: 0 2px 12px #ffb30022;
}

/* Lado direito */
.right {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 40px;
  background: rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(10px);
  min-width: 350px;
}

/* Botão de tema */
.theme-toggle {
  position: absolute;
  top: 20px;
  left: 20px;
  background: #fffbe6;
  border: 2px solid #FFD400;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  font-size: 1.4rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
  z-index: 2;
}
.theme-toggle:hover {
  background: #FFD400;
  color: #000;
}

/* Botões */
.nav-buttons {
  position: absolute;
  top: 20px;
  right: 20px;
  display: flex;
  gap: 8px;
}
.nav-buttons button {
  padding: 8px 18px;
  background: transparent;
  border: 2px solid #FFD400;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
  color: #ff8c00;
  display: flex;
  align-items: center;
  gap: 4px;
}
.nav-buttons .active {
  background: #FFD400;
  color: #000;
  box-shadow: 0 2px 8px #ffd40044;
}

/* Formulário */
.form-box {
  width: 100%;
  max-width: 400px;
  background: rgba(255, 255, 255, 0.92);
  padding: 32px 28px 24px 28px;
  border-radius: 18px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.13);
  transition: all 0.3s ease;
  margin-top: 30px;
}
.form-box h2 {
  margin-bottom: 22px;
  text-align: center;
  font-weight: bold;
  color: #ff8c00;
}
.form-box label {
  font-weight: 600;
  margin-bottom: 2px;
  margin-top: 8px;
  display: block;
  color: #ff8c00;
  text-align: left;
}
.input-icon {
  position: relative;
  margin-bottom: 15px;
}
.input-icon i.bi {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #FFD400;
  font-size: 1.2rem;
  z-index: 2;
}
.input-icon input {
  width: 100%;
  padding: 12px 12px 12px 38px;
  border: 1px solid #ccc;
  border-radius: 12px;
  outline: none;
  transition: 0.2s;
  background: #fffbe6;
  font-size: 1rem;
}
.input-icon input:focus {
  border-color: #FFD400;
  box-shadow: 0 0 8px rgba(255, 212, 0, 0.3);
}
.input-icon .bi-eye,
.input-icon .bi-eye-slash {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  color: #ff8c00;
  font-size: 1.2rem;
  z-index: 2;
}

/* Checkbox e links */
.checkbox {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 15px;
  font-size: 0.97rem;
}
.checkbox label {
  color: #333;
  font-weight: 500;
}
a {
  color: #d89200;
  font-size: 14px;
  text-decoration: none;
  transition: color 0.2s;
}
a:hover {
  text-decoration: underline;
  color: #ff8c00;
}

/* Botões principais */
.btn-primary {
  width: 100%;
  padding: 14px;
  background: linear-gradient(90deg, #FFD400 60%, #ff8c00 100%);
  border: none;
  border-radius: 12px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
  color: #222;
  margin-top: 10px;
  font-size: 1.08rem;
  box-shadow: 0 2px 8px #ffd40033;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}
.btn-primary:hover {
  background: linear-gradient(90deg, #ffb300 60%, #ff8c00 100%);
  color: #fff;
}
.btn-primary:disabled {
  background: #ccc;
  cursor: not-allowed;
  color: #666;
}
.btn-secondary {
  width: 100%;
  padding: 12px;
  background: transparent;
  border: 2px solid #FFD400;
  border-radius: 12px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
  margin-top: 10px;
  color: #ff8c00;
}
.btn-secondary:hover {
  background: #FFD400;
  color: #000;
}
.error {
  color: #d32f2f;
  margin-bottom: 10px;
  font-size: 15px;
  text-align: center;
  font-weight: 500;
}

/* Mensagem de verificação de email */
.checking-message {
  color: #f39c12;
  font-size: 0.875rem;
  margin-bottom: 10px;
  text-align: center;
}

/* Responsivo */
@media (max-width: 900px) {
  .container {
    flex-direction: column;
    min-height: 100vh;
  }
  .left, .right {
    flex: unset;
    width: 100%;
    min-width: 0;
    min-height: 320px;
    padding: 32px 10px;
  }
  .form-box {
    margin-top: 0;
  }
  .theme-toggle, .nav-buttons {
    position: static;
    margin-bottom: 16px;
  }
}

/* Dark mode */
:global(body.dark-mode) .right {
  background: rgba(20, 20, 20, 0.85);
}
:global(body.dark-mode) .form-box {
  background: rgba(40, 40, 40, 0.97);
  color: #fff;
}
:global(body.dark-mode) .form-box input {
  background: #232323;
  color: #fff;
  border: 1px solid #555;
}
:global(body.dark-mode) .form-box input:focus {
  border-color: #FFD400;
}
:global(body.dark-mode) .btn-primary {
  background: linear-gradient(90deg, #FFD400 60%, #ff8c00 100%);
  color: #000;
}
:global(body.dark-mode) .btn-primary:disabled {
  background: #555;
  color: #888;
}
:global(body.dark-mode) .btn-secondary {
  border-color: #FFD400;
  color: #FFD400;
}
:global(body.dark-mode) .btn-secondary:hover {
  background: #FFD400;
  color: #000;
}
:global(body.dark-mode) .nav-buttons button,
:global(body.dark-mode) .theme-toggle {
  background: #232323;
  color: #FFD400;
  border: 1px solid #FFD400;
}
</style>c