const players = [
    "Messi - Forward - 30 - 10",
    "Ronaldo - Forward - 28 - 12",
    "Neymar - Forward - 25 - 13",
    "De Bruyne - Midfielder - 15 - 18",
    "Kante - Midfielder - 5 - 6",
    "Van Dijk - Defender - 5 - 3",
    "Alisson - Goalkeeper - 0 - 1"
];
function reportTopPerformers(minPerformance, players) {
    const selected = players
        .map(p => {
            const parts = p.split(" - ");
            return {
             name: parts[0],
             performance: Number(parts[2]) + Number(parts[3])
            };
        })
        .filter(p => p.performance >= minPerformance);
    selected
        .map(p => `${p.name}: ${p.performance}`)
        .forEach(line => console.log(line));
    const total = selected
        .map(p => p.performance)
        .reduce((sum, value) => sum + value, 0);
    console.log("Tổng hiệu suất: " + total);
    return total;
}
reportTopPerformers(30, players);
reportTopPerformers(20, players);
reportTopPerformers(50, players);