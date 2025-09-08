// Kite Star Pattern
//     *
//    ***
//   *****
//  *******
// *********
//   *****
//    ***
//     *



for(row=5; row>=1; row--){
    let str = ''

    for(col=1; col<=row; col++){
        str =str + ' '
    }
    // console.log(str)

    for(let star=9; star>=2*row-1; star--){
        str = str + '*'
    }
    console.log(str)
}

for(row=1; row<=3; row++){
    let str = '  '

    for(col=1; col<=row; col++){
        str =str + ' '
    }
    // console.log(str)

    for(let star=5; star>=2*row-1; star--){
        str = str + '*'
    }
    console.log(str)
}