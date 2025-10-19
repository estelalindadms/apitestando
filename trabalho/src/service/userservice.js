import { api } from './api'

function buscarUsers() {
    return api.get('/users')
}

function buscarUserById(id) {
    return api.get(`/users/${id}`)
}

function criarUser(user) {
    return api.post('/users', user)
}

function atualizarUser(id, user) {
    return api.put(`/users/${id}`, user)
}

function deletarUser(id) {
    return api.delete(`/users/${id}`)
}

// Nova função para verificar email existente
function verificarEmailExistente(email) {
    return api.get(`/users?email=${email}`)
}

export default {
    buscarUsers,
    buscarUserById,
    criarUser,
    atualizarUser,
    deletarUser,
    verificarEmailExistente
}