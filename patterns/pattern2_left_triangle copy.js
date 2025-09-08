// Left Triangle Star Pattern
//     *
//    **
//   ***
//  ****
// *****


for(row=1; row<=5; row++){
    let str = ' ';
    for(col=5; col>=row; col--){
        str = str + ' '
    }
    // console.log(str)
    for(let star=1; star<=row; star++){
        str = str + "*"
    }
    console.log(str)
}


