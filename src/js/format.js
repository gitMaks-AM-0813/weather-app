export function formatTemp(temp, belowZero) {
    const sign = temp > 0 ? '-': "+";
    return `${sign} ${temp} ℃`;
}