/* eslint-disable react/prop-types */
import { Bar } from "react-chartjs-2";
import "chart.js/auto"; // enregistre automatiquement les types de graphiques Chart.js

// maintainAspectRatio: false -> le graphique prend la hauteur de son conteneur (adaptée à chaque écran)
const OPTIONS = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { labels: { boxWidth: 12, font: { size: 11 } } } },
};

function BarChart({ chartData }) {
    return (
        <div className="relative w-full h-64 sm:h-72 xl:h-64 rounded-lg border border-gray-200 p-2">
            <Bar data={chartData} options={OPTIONS} />
        </div>
    );
}

export default BarChart;
