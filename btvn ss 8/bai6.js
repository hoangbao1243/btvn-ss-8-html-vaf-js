const players = [
    "Messi - Forward - 30 - 10 - 34",
    "Ronaldo - Forward - 28 - 12 - 36",
    "Neymar - Forward - 15 - 23 - 34",
    "De Bruyne - Midfielder - 8 - 25 - 35",
    "Van Dijk - Defender - 5 - 3 - 33",
    "Alisson - Goalkeeper - 0 - 1 - 38"
];
function reportByPosition(players) {
    const minGoals = 5;
    const grouped = players
        .map(p => {
            const parts = p.split(" - ");
            return {
                name: parts[0],
                position: parts[1],
                goals: Number(parts[2]),
                assists: Number(parts[3]),
                matches: Number(parts[4])
            };
        })
        .filter(p => p.goals >= minGoals)
        .reduce((acc, player) => {
            if (!acc[player.position]) {
                acc[player.position] = {
                    count: 0,
                    totalGoals: 0,
                    totalAssists: 0,
                    totalMatches: 0,
                    totalPerformance: 0
                };
            }
            acc[player.position].count += 1;
            acc[player.position].totalGoals += player.goals;
            acc[player.position].totalAssists += player.assists;
            acc[player.position].totalMatches += player.matches;
            acc[player.position].totalPerformance += player.goals + player.assists;
            return acc;
        }, {})
    console.log("BÁO CÁO HIỆU SUẤT THEO VỊ TRÍ\n");
    Object.entries(grouped).forEach(([position, data]) => {
        const avg = (data.totalPerformance / data.totalMatches).toFixed(2);
        console.log(position + ":\n");
        console.log("- Số cầu thủ: " + data.count);
        console.log("- Tổng bàn thắng: " + data.totalGoals);
        console.log("- Tổng kiến tạo: " + data.totalAssists);
        console.log("- Tổng số trận: " + data.totalMatches);
        console.log("- Trung bình hiệu suất/trận: " + avg + "\n");
    });
    const totalGoalsTeam = Object.values(grouped)
        .map(g => g.totalGoals)
        .reduce((sum, value) => sum + value, 0);
    console.log("------------------------");
    console.log("Tổng bàn thắng toàn đội : " + totalGoalsTeam);
}
reportByPosition(players);