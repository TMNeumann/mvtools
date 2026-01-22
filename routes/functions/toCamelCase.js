function toCamelCase(el) {
    const composed = el.split(" ")
    let completed
    for (let i = 0; i < composed.length; i++) {
        const element = composed[i];
        const lower = element.toLowerCase()
        const croped = lower.substring(1)
        const fullWord = element[0] + croped
        if (i === 0 ) {
            completed = fullWord
        } else {
            completed = completed + ' ' + fullWord
        }
    }
    return completed
}
module.exports = toCamelCase