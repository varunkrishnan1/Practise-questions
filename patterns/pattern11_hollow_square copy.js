// Hollow Square Star Pattern
// *****
// *   *
// *   *
// *   *
// *****

for(row=1; row<=5; row++){
    let str = '';

    for(col=1; col<=5; col++){
        if(row == 1 || row == 5 || col == 5 || col == 1 ){
            str = str + '*'
        }else{
            str = str + ' '
        }
    }
    console.log(str)
    
}