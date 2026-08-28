export function getAdvice(temp) {
    if (temp < 0) {
        return "Вдягніть теплу куртку.";
    } else if (temp <= 15) {
        return "Візьміть светр.";
    } else if (temp <= 25) {
        return "Легкий одяг підійде.";
    } else {
       return "Легкий одяг та вода з собою.";
    }
}

