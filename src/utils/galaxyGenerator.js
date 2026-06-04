export function generateGalaxy() {
    const starColors = ["#ffffff", "#ffe9e4", "#d4fbff", "#ffd27d", "#fff5f2"];
    const nebulaColors = ["#4b0082", "#00008b", "#8b0000", "#006400", "#483d8b"];

    const planetData = Array.from({ length: Math.floor(Math.random() * 5) + 2 }, () => ({
        position: [
            (Math.random() - 0.5) * 400,
            (Math.random() - 0.5) * 100,
            (Math.random() - 0.5) * 400
        ],
        size: Math.random() * 10 + 2,
        color: `hsl(${Math.random() * 360}, 70%, 50%)`,
        speed: Math.random() * 0.01
    }));

    const asteroidData = Array.from({ length: Math.floor(Math.random() * 50) + 20 }, () => ({
        position: [
            (Math.random() - 0.5) * 200,
            (Math.random() - 0.5) * 50,
            (Math.random() - 0.5) * 200
        ],
        size: Math.random() * 2 + 0.5,
        rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI]
    }));

    return {
        starColor: starColors[Math.floor(Math.random() * starColors.length)],
        nebulaColor: nebulaColors[Math.floor(Math.random() * nebulaColors.length)],
        planets: planetData,
        asteroids: asteroidData,
        hasBlackHole: Math.random() > 0.9,
        blackHolePosition: [(Math.random() - 0.5) * 500, 0, (Math.random() - 0.5) * 500]
    };
}
