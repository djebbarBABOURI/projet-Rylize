import { useState } from "react";
import toast from "react-hot-toast";
import { useAuthContext } from "../context/UtilisateurAuthContext";
import { api } from "../services/api.js";

const useConnexion = () => {
    const [loading, setLoading] = useState(false);
    const { setAuthUtilisateur } = useAuthContext();

    const connexion = async (email, mdp) => {
        const success = handleInputErrors(email, mdp);
        if (!success) return;
        setLoading(true);
        try {
            const data = await api.post("/api/authautification/connexion", { email, mdp });

            localStorage.setItem("Auth-Utilisateur", JSON.stringify(data));
            setAuthUtilisateur(data);
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return { loading, connexion };
};
export default useConnexion;

function handleInputErrors(email, mdp) {
    if (!email || !mdp) {
        toast.error("Veuillez remplir tout les champs ! ");
        return false;
    }

    return true;
}
