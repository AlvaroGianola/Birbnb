import { useContext, useState, useEffect, createContext } from "react"
import Keycloak from 'keycloak-js';
import { setupAxiosInterceptors } from "../api/api";

const keycloakOptions = {
    url: process.env.REACT_APP_KEYCLOAK_URL,
    realm: "reino-birbnb",
    clientId: "react-app-client"
}

const KeycloakContext = createContext()

export function useKeycloak() {
    return useContext(KeycloakContext);
}

export function KeycloakProvider({ children }) {
    const [keycloak, setKeycloak] = useState(null)

    useEffect(() => {
        const initKeycloak = async () => {
            const keycloakInstance = new Keycloak(keycloakOptions)
            try {
                await keycloakInstance.init({ onLoad: 'check-sso' })
                setKeycloak(keycloakInstance)
                if (keycloakInstance.authenticated) {
                    console.log(keycloakInstance)
                }
                
                setupAxiosInterceptors(keycloakInstance)
            } catch (error) {
                console.log(`Error ${error}`)
            }
        }

        initKeycloak()
    }, [])

    const handleLogin = () => keycloak?.login()

    const handleLogout = () => keycloak?.logout()

    const handleRegister = () => keycloak?.register()

    const estaAutenticado = () => keycloak ? keycloak.authenticated : false

    return (
        <KeycloakContext.Provider
            value={{ keycloak, handleLogin, handleLogout, estaAutenticado, handleRegister}}
            >
                {keycloak ? children : <div>🔒 Cargando autenticación...</div>}
        </KeycloakContext.Provider>
    )
}