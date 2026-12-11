/* eslint-disable react/prop-types */
import { useState } from "react";
import { capitaliser, formaterMontant } from "../utils.js";

const TableauDepense = ({
  listDepense,
  formatDate,
  onEdit,
  onDelete,
  onAdd,
  recherche,
  onRecherche,
  categories = [],
  categorieFiltre,
  onCategorieFiltre,
  pagination,
  onPage,
  urlExport,
}) => {
  const [selectedDepenses, setSelectedDepenses] = useState(new Set());

  // Gestion du changement de la checkbox
  const handleCheckboxChange = (id) => {
    const updatedSelected = new Set(selectedDepenses);
    if (updatedSelected.has(id)) {
      updatedSelected.delete(id);
    } else {
      updatedSelected.add(id);
    }
    setSelectedDepenses(updatedSelected);
  };

  // Gestion de la suppression
  const handleDelete = () => {
    if (selectedDepenses.size > 0) {
      onDelete(Array.from(selectedDepenses));
      setSelectedDepenses(new Set());
    }
  };

  return (
    <div className="w-full min-w-0">
      {/* Conteneur flex pour les actions */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {/* Bouton Ajouter */}
        <button
          className="btn btn-primary h-10 flex-1 sm:flex-none sm:w-32 flex border border-transparent bg-blue-600 text-white rounded-md shadow-md hover:bg-blue-700 transition duration-200"
          onClick={onAdd}
        >
          Ajouter
        </button>

        {/* Bouton Supprimer Sélectionnés */}
        <button
          disabled={selectedDepenses.size === 0}
          className="btn btn-danger h-10 flex-1 sm:flex-none flex items-center justify-center whitespace-nowrap"
          onClick={() => document.getElementById('my_modal_1').showModal()}
        >
          Supprimer<span className="hidden sm:inline">&nbsp;Sélectionnés</span>
        </button>

        {/* Export CSV : reprend les filtres actifs */}
        <a className="btn btn-outline h-10 flex-1 sm:flex-none" href={urlExport} download>
          Exporter en CSV
        </a>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        {/* Barre de recherche (côté serveur) */}
        <input
          type="text"
          placeholder="Rechercher une dépense..."
          className="input input-bordered w-full sm:w-auto sm:flex-1 sm:min-w-[12rem]"
          aria-label="Rechercher une dépense"
          value={recherche}
          onChange={(e) => onRecherche(e.target.value)}
        />
        <select
          className="select select-bordered w-full sm:w-auto sm:max-w-[16rem]"
          value={categorieFiltre}
          onChange={(e) => onCategorieFiltre(e.target.value)}
          aria-label="Filtrer par catégorie"
        >
          <option value="">Toutes les catégories</option>
          {categories.map((c) => (
            <option key={c._id} value={c.nom}>{capitaliser(c.nom)}</option>
          ))}
        </select>
      </div>

      {/* Modal pour confirmation de suppression */}
      <dialog id="my_modal_1" className="modal">
        <div className="modal-box rounded-lg shadow-lg bg-white p-6 max-w-md mx-auto transition-transform transform scale-100">
          <h3 className="font-bold text-xl text-center text-gray-800 mb-4">Confirmation</h3>
          <p className="text-gray-600 text-center py-2">
            Êtes-vous sûr de vouloir supprimer {selectedDepenses.size > 1 ? `ces ${selectedDepenses.size} éléments` : "cet élément"} ? Cette action est irréversible.
          </p>
          <div className="modal-action flex justify-center space-x-4 mt-6">
            <form method="dialog">
              <button className="btn btn-outline transition duration-200 bg-blue-600 text-white">Annuler</button>
              <button
                onClick={handleDelete}
                disabled={selectedDepenses.size === 0}
                className={`btn btn-danger ml-5 transition duration-200  hover:bg-gray-200  ${selectedDepenses.size === 0 ? "opacity-50 cursor-not-allowed" : "hover:bg-red-600"}`}
              >
                Supprimer
              </button>
            </form>
          </div>
        </div>
      </dialog>

      {/* Mobile (< 768px) : une carte par dépense, plus lisible qu'un tableau à 6 colonnes */}
      <ul className="md:hidden space-y-2">
        {listDepense.length > 0 ? (
          listDepense.map((depense) => (
            <li key={depense._id} className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg">
              <input
                type="checkbox"
                className="checkbox mt-1 shrink-0"
                aria-label={`Sélectionner la dépense de ${formaterMontant(depense.montant)}`}
                checked={selectedDepenses.has(depense._id)}
                onChange={() => handleCheckboxChange(depense._id)}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold">{formaterMontant(depense.montant)}</span>
                  <span className="text-sm text-gray-500 whitespace-nowrap">{formatDate(depense.date)}</span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="badge badge-outline h-auto py-0.5 text-left whitespace-normal">{capitaliser(depense.categorie)}</span>
                </div>
                {depense.description && (
                  <p className="mt-1 text-sm text-gray-600 break-words">{depense.description}</p>
                )}
              </div>
              <button onClick={() => onEdit(depense)} className="btn btn-ghost btn-sm shrink-0">
                Modifier
              </button>
            </li>
          ))
        ) : (
          <li className="text-center py-4">Aucune dépense trouvée.</li>
        )}
      </ul>

      {/* Tablette et ordinateur (≥ 768px) : tableau ; seul le tableau défile si l'espace manque */}
      <div className="hidden md:block overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th></th>
              <th>Montant</th>
              <th>Catégorie</th>
              <th>Date</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {listDepense.length > 0 ? (
              listDepense.map((depense) => (
                <tr key={depense._id}>
                  <td>
                    <label>
                      <input
                        type="checkbox"
                        className="checkbox"
                        aria-label={`Sélectionner la dépense de ${formaterMontant(depense.montant)}`}
                        checked={selectedDepenses.has(depense._id)}
                        onChange={() => handleCheckboxChange(depense._id)}
                      />
                    </label>
                  </td>
                  <td className="whitespace-nowrap">{formaterMontant(depense.montant)}</td>
                  <td>{capitaliser(depense.categorie)}</td>
                  <td className="whitespace-nowrap">{formatDate(depense.date)}</td>
                  <td className="max-w-xs break-words">{depense.description}</td>
                  <td>
                    <button
                      onClick={() => onEdit(depense)}
                      className="btn btn-ghost btn-xs"
                    >
                      Modifier
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">Aucune dépense trouvée.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && pagination.pages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-2 mt-4">
          <span className="text-sm text-gray-600">{pagination.total} dépenses</span>
          <div className="join">
            <button className="join-item btn btn-sm" disabled={pagination.page <= 1} onClick={() => onPage(pagination.page - 1)}>«</button>
            <button className="join-item btn btn-sm no-animation">Page {pagination.page} / {pagination.pages}</button>
            <button className="join-item btn btn-sm" disabled={pagination.page >= pagination.pages} onClick={() => onPage(pagination.page + 1)}>»</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TableauDepense;
