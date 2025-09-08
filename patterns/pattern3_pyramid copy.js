// Pyramid Star Pattern
//     *
//    ***
//   *****
//  *******
// *********

for(row=1; row<=5; row++){
    let str =  ' ';
    for(col=5; col>=row; col--){
        str = str + ' '
    }
    // console.log(str)
    for(let star=1; star<=2*row-1; star++){
        str = str + '*'
    }
    console.log(str)
}