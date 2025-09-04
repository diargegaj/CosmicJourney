import { useSolarSystem } from "../lib/stores/useSolarSystem";
import { planetData } from "../lib/planetData";

export default function PlanetInfo() {
  const { selectedPlanet, setSelectedPlanet } = useSolarSystem();

  if (!selectedPlanet) return null;

  const planet = planetData.find(p => p.name === selectedPlanet);
  if (!planet) return null;

  return (
    <div className="absolute top-4 right-4 w-80 bg-gray-800/90 backdrop-blur-sm border border-gray-600 rounded-lg p-6 text-gray-100">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-2xl font-bold text-orange-400">{planet.name}</h2>
        <button
          onClick={() => setSelectedPlanet(null)}
          className="text-gray-400 hover:text-gray-200 text-xl"
        >
          ×
        </button>
      </div>

      <div className="space-y-4">
        <p className="text-sm text-gray-300">{planet.description}</p>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-orange-400 font-semibold">Distance:</span>
            <br />
            {planet.distance} AU
          </div>
          <div>
            <span className="text-orange-400 font-semibold">Size:</span>
            <br />
            {planet.size} km
          </div>
        </div>

        <div>
          <h3 className="text-orange-400 font-semibold mb-2">Interesting Facts:</h3>
          <ul className="space-y-1 text-sm">
            {planet.facts.map((fact, index) => (
              <li key={index} className="flex items-start">
                <span className="text-purple-400 mr-2">•</span>
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
