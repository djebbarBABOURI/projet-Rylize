import { useState } from "react";
import { Link } from "react-router-dom";
import useInscription from "../../hooks/useInscription.js";
import InsForm from "./InsForm.jsx";
const Inscription = () => {
    const [inputs, setInputs] = useState({
        nom: "",
        prenom: "",
        email: "",
        mdp: "",
        confirm_mdp: "",
        adresse: "",
    });
    const { loading, inscription } = useInscription();
    const handleSubmit = async (e) => {
        e.preventDefault();
        await inscription(inputs);
    }
    return (
        <div className='w-full max-w-2xl mx-auto'>
            <div className='h-full w-full p-4 sm:p-6 bg-white rounded-lg shadow-lg transition-shadow duration-300 hover:shadow-xl'>
                <img src="/logo-icon.svg" alt="Rylize" className="h-14 w-14 mx-auto mb-4" />
                <h1 className='text-2xl sm:text-3xl font-semibold text-gray-800 text-center mb-6'>
                    Inscription
                </h1>

                <form className='space-y-6' onSubmit={handleSubmit}>

                    <InsForm inputs={inputs} setInputs={setInputs} isInscription={true} />
                    <Link className='text-sm text-blue-600 hover:underline' to='/connexion'>
                        Vous avez déjà un compte?
                    </Link>

                    <div>
                        <button className='btn btn-block h-10 mt-4 border border-transparent bg-blue-600 text-white rounded-md shadow-md hover:bg-blue-700 transition duration-200'
                            disabled={loading}
                        >
                            {loading ? <span className="loading loading-dots loading-md"></span> : "Inscription"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Inscription;
