import axios from "axios"

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL

export async function getAlojamientos(params) {
    
    const response = await axios.get(`${API_BASE_URL}/alojamientos?${params.toString()}`)
    
    return response.data
}


export async function getNotificacionesLeidas(idUsuario, leidas) {

    const response = await axios.get(`${API_BASE_URL}/usuarios/${idUsuario}/notificaciones?leida=${leidas}`)

    return response.data
}


export async function getAlojamientoPorId(id) {
    const response = await axios.get(`${API_BASE_URL}/alojamientos/${id}`)

    return response.data
}
