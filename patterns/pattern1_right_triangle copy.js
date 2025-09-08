// Right Triangle Star Pattern
// *
// **
// ***
// ****
// *****


for(row=1; row<=5; row++){
    let str = ''

    for(col=1; col<=row; col++){
        str = str + '*'
    }
    console.log(str)
}