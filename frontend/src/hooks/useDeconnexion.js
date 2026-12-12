import { useState } from "react";
import { useAuthContext } from "../context/UtilisateurAuthContext";
import toast from "react-hot-toast";
import { api } from "../services/api.js";

const useLogout = () => {
    const [loading, setLoading] = useState(false);
    const { setAuthUtilisateur } = useAuthContext();

    const deconnecter = async () => {
        setLoading(true);
        try {
            await api.post("/api/authautification/deconnexion");

            localStorage.removeItem("Auth-Utilisateur");
            setAuthUtilisateur(null);
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return { loading, deconnecter };
};
export default useLogout;
