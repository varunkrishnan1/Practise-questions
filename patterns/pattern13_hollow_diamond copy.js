// Hollow Diamond Star Pattern
//     *
//    * *
//   *   *
//  *     *
// *       *
//  *     *
//   *   *
//    * *
//     *


for (row = 5; row >= 1; row--) {
    let str = '';

    for (col = 1; col <= row; col++) {
        str = str + ' '
    }
    for (let star = 9; star >= 2 * row - 1; star--) {
        if (star == 9 || row == 5 || star == 2 * row - 1) {
            str = str + '*'
        } else {
            str = str + ' '
        }
    }
    console.log(str)


}
    for(row=1; row<=5; row++){
    let str = '';

    for(col=1; col<=row; col++){
        str = str + ' '
    }
 
    for(star=9; star>=2*row-1; star--){
        if(star == 9 || star == 2 * row - 1){
            str = str + '*'
        }else{
            str = str + ' '
        }
    }
    console.log(str)
}