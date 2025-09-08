// Plus/Cross Star Pattern
//   *
//   *
// *****
//   *
//   *

for(row=1; row<=5; row++){
    let str =  ''

    for(col=1; col<=5; col++){
        if(col==3 || row==3){
            str = str + '*'
        }else{
            str = str + ' '
        }
    }
    console.log(str)
}