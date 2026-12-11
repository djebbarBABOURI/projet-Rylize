/* eslint-disable react/prop-types */
import { Pie } from "react-chartjs-2";
import "chart.js/auto"; // enregistre automatiquement les types de graphiques Chart.js

// Légende en bas : un camembert garde ainsi toute sa largeur, même sur un petit écran
const OPTIONS = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11 } } } },
};

function PieChart({ chartData }) {
    return (
        <div className="relative w-full h-72 rounded-lg border border-gray-200 p-2">
            <Pie data={chartData} options={OPTIONS} />
        </div>
    );
}

export default PieChart;
