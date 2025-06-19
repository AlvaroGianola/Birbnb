import { createContext, useContext, useState } from "react";

const AuthContext = createContext()

export const useAuthContext = () =>  useContext(AuthContext)

export function AuthContextProvider({children}) {
    const [id, setId] = useState(null)
    const [nombreUsuario, setNombreUsuario] = useState("")
    const [email, setEmail] = useState("")

    function cambiarId(nuevoId) {
        setId(nuevoId)
    }

    function cambiarNombreUsuario(nuevoNombre) {
        setNombreUsuario(nuevoNombre)
    }

    function cambiarEmail(nuevoEmail) {
        setEmail(nuevoEmail)
    }

    return (
        <AuthContext.Provider value={{id, nombreUsuario, email, cambiarId, cambiarNombreUsuario, cambiarEmail}}>
        {children}
        </AuthContext.Provider>
    )
}