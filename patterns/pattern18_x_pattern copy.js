// X Pattern with Stars
// *   *
//  * *
//   *
//  * *
// *   *



for(row=1; row<=5; row++){
    let str =  ''

    for(col=1; col<=5; col++){
        if(col+row==6 || row==col){
            str = str + '*'
        }else{
            str = str + ' '
        }
    }
    console.log(str)
}