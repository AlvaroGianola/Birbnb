import axios from "axios"

const apiClient = axios.create({baseURL: process.env.REACT_APP_API_BASE_URL})

export const setupAxiosInterceptors = (keycloak) => {
  apiClient.interceptors.request.use(
    (config) => {
      if (keycloak && keycloak.authenticated) {
        config.headers.Authorization = `Bearer ${keycloak.token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );
};

export async function getAlojamientos(params) {
    
    const response = await apiClient.get(`/alojamientos?${params.toString()}`)

    return response.data
}

export async function getNotificacionesLeidas(idUsuario, leidas) {

    const response = await apiClient.get(`/usuarios/${idUsuario}/notificaciones?leida=${leidas}`)

    return response.data
}


export async function getAlojamientoPorId(id) {
    const response = await apiClient.get(`/alojamientos/${id}`)

    return response.data
}

export async function crearReserva(reserva) {
    const response = await apiClient.post(`/reservas`, reserva)

    return response.data
}