
function trataData(arg){
    // let sliced = arg.slice(0, 10);
    // let splited = sliced.split('-');
    // arranged = splited[2] + '/'+ splited[1] + '/'+ splited[0];
    // return arranged;

    let sliced = String(arg).slice(0, 10);
    let splited = sliced.split('-');
    let arranged = splited[2] + '/'+ splited[1] + '/'+ splited[0];
    return arranged
}
module.exports = trataData