import { create } from "zustand";

interface SolarSystemState {
  selectedPlanet: string | null;
  isPlaying: boolean;
  animationSpeed: number;
  cameraPosition: [number, number, number];
  
  // Actions
  setSelectedPlanet: (planet: string | null) => void;
  setIsPlaying: (playing: boolean) => void;
  setAnimationSpeed: (speed: number) => void;
  setCameraPosition: (position: [number, number, number]) => void;
  resetView: () => void;
  initializeSystem: () => void;
}

export const useSolarSystem = create<SolarSystemState>((set) => ({
  selectedPlanet: null,
  isPlaying: true,
  animationSpeed: 1,
  cameraPosition: [0, 50, 100],
  
  setSelectedPlanet: (planet) => set({ selectedPlanet: planet }),
  
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  
  setAnimationSpeed: (speed) => set({ animationSpeed: speed }),
  
  setCameraPosition: (position) => set({ cameraPosition: position }),
  
  resetView: () => set({ 
    cameraPosition: [0, 50, 100],
    selectedPlanet: null 
  }),
  
  initializeSystem: () => set({ 
    isPlaying: true,
    animationSpeed: 1,
    selectedPlanet: null 
  }),
}));
