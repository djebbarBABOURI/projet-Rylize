/* eslint-disable react/prop-types */
import { Line } from "react-chartjs-2";
import "chart.js/auto"; // enregistre automatiquement les types de graphiques Chart.js

// maintainAspectRatio: false -> le graphique prend la hauteur de son conteneur (adaptée à chaque écran)
const OPTIONS = {
    responsive: true,
    maintainAspectRatio: false,
    layout: { padding: { left: 4, right: 12 } }, // évite que le dernier point soit rogné au bord
    plugins: { legend: { labels: { boxWidth: 12, font: { size: 11 } } } },
};

function LineChart({ chartData }) {
    return (
        <div className="relative w-full h-64 sm:h-72 xl:h-64 rounded-lg border border-gray-200 p-2">
            <Line data={chartData} options={OPTIONS} />
        </div>
    );
}

export default LineChart;
