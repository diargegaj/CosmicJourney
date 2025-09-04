export interface PlanetData {
  name: string;
  size: number;
  distance: number;
  color: string;
  orbitSpeed: number;
  rotationSpeed: number;
  description: string;
  facts: string[];
}

export const planetData: PlanetData[] = [
  {
    name: "Mercury",
    size: 1.5,
    distance: 20,
    color: "#8C7853",
    orbitSpeed: 0.8,
    rotationSpeed: 0.1,
    description: "The closest planet to the Sun, Mercury is a small, rocky world with extreme temperatures.",
    facts: [
      "Closest planet to the Sun",
      "No atmosphere to retain heat",
      "Temperature ranges from -290°F to 800°F",
      "Smallest planet in our solar system"
    ]
  },
  {
    name: "Venus",
    size: 2.2,
    distance: 30,
    color: "#FFC649",
    orbitSpeed: 0.6,
    rotationSpeed: -0.05,
    description: "Venus is the hottest planet in our solar system due to its thick, toxic atmosphere.",
    facts: [
      "Hottest planet in the solar system",
      "Thick, toxic atmosphere of carbon dioxide",
      "Rotates backwards compared to most planets",
      "Sometimes called Earth's twin"
    ]
  },
  {
    name: "Earth",
    size: 2.5,
    distance: 40,
    color: "#6B93D6",
    orbitSpeed: 0.5,
    rotationSpeed: 1,
    description: "Our home planet, the only known world to harbor life in the universe.",
    facts: [
      "Only known planet with life",
      "71% of surface covered by water",
      "Has one natural satellite: the Moon",
      "Perfect distance from Sun for liquid water"
    ]
  },
  {
    name: "Mars",
    size: 2,
    distance: 55,
    color: "#CD5C5C",
    orbitSpeed: 0.4,
    rotationSpeed: 0.9,
    description: "The Red Planet, named for its rusty color due to iron oxide on its surface.",
    facts: [
      "Called the Red Planet",
      "Has the largest volcano in the solar system",
      "Day length similar to Earth (24.6 hours)",
      "Has two small moons: Phobos and Deimos"
    ]
  },
  {
    name: "Jupiter",
    size: 6,
    distance: 80,
    color: "#D8CA9D",
    orbitSpeed: 0.2,
    rotationSpeed: 2,
    description: "The largest planet in our solar system, a gas giant with a Great Red Spot storm.",
    facts: [
      "Largest planet in the solar system",
      "Great Red Spot is a giant storm",
      "Has over 80 known moons",
      "Made mostly of hydrogen and helium"
    ]
  },
  {
    name: "Saturn",
    size: 5,
    distance: 120,
    color: "#FAD5A5",
    orbitSpeed: 0.15,
    rotationSpeed: 1.8,
    description: "Famous for its spectacular ring system, Saturn is a gas giant with low density.",
    facts: [
      "Famous for its ring system",
      "Less dense than water",
      "Has over 80 known moons",
      "Titan is larger than Mercury"
    ]
  },
  {
    name: "Uranus",
    size: 3.5,
    distance: 160,
    color: "#4FD0E3",
    orbitSpeed: 0.1,
    rotationSpeed: 1.2,
    description: "An ice giant that rotates on its side, Uranus has a unique tilted rotation.",
    facts: [
      "Rotates on its side",
      "Coldest planetary atmosphere",
      "Has faint rings",
      "Made of water, methane, and ammonia ices"
    ]
  },
  {
    name: "Neptune",
    size: 3.3,
    distance: 200,
    color: "#4B70DD",
    orbitSpeed: 0.08,
    rotationSpeed: 1.1,
    description: "The windiest planet with speeds up to 1,200 mph, Neptune is the furthest planet from the Sun.",
    facts: [
      "Windiest planet in the solar system",
      "Furthest planet from the Sun",
      "Has 14 known moons",
      "Takes 165 Earth years to orbit the Sun"
    ]
  }
];
