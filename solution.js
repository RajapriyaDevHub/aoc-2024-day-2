function checkReport(report) {
    let isIncreasing = true;
    let isDecreasing = true;

    for (let i = 0; i < report.length - 1; i++) {
        const diff = report[i + 1] - report[i];
        const absDiff = Math.abs(diff);

        if (absDiff < 1 || absDiff > 3) {
            return `${report.join(" ")} is unsafe because the difference between adjacent levels is greater than 3 or less than 1.`;
        }

        if (diff <= 0) {
            isIncreasing = false;
        }

        if (diff >= 0) {
            isDecreasing = false;
        }
    }

    if (isIncreasing) {
        return `${report.join(" ")} is safe because the levels are gradually increasing by 1 to 3.`;
    }

    if (isDecreasing) {
        return `${report.join(" ")} is safe because the levels are gradually decreasing by 1 to 3.`;
    }

    return `${report.join(" ")} is unsafe because the levels are not all increasing or all decreasing.`;
}

const reports = [
    [7, 6, 4, 2, 1],
    [1, 2, 7, 8, 9],
    [9, 7, 6, 2, 1],
    [1, 3, 2, 4, 5],
    [8, 6, 4, 4, 1],
    [1, 3, 6, 7, 9]
];

for (const report of reports) {
    console.log(checkReport(report));
}