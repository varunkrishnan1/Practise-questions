// Pascal Triangle Star Pattern
//     *
//    * *
//   * * *
//  * * * *
// * * * * *

for(row=5; row>=1; row--){
    let str = '';

    for(col=1; col<=row; col++){
        str = str + ' '
    }
    // console.log(str)

    for(let star=5; star>=row; star--){
        str = str+ ' *'
    }
    console.log(str)
}