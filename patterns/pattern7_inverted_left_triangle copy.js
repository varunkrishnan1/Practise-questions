// Inverted Left Triangle Star Pattern
// *****
//  ****
//   ***
//    **
//     *

for(row=1; row<=5; row++){
    let str = '';

    for(col=1; col<=row; col++){
        str = str + ' '
    }

    for(let star=5; star>=row; star--){
        str = str + '*'
    }
    console.log(str)
}