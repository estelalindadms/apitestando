import axios from 'axios'

export const api = axios.create({
    baseURL: 'https://68a6f8a0639c6a54e9a0837d.mockapi.io/api/v1',
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json'
    }
})