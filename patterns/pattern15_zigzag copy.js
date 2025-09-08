// Zigzag Star Pattern
// *   *   *
//  * * * * 
// *   *   *
//  * * * * 
// *   *   *

for (row = 1; row <= 5; row++) {
    let str = '';

    for (col = 1; col <= 9; col++) {   
        if ((row % 2 != 0 && col % 4 == 1) || (row % 2 == 0 && col % 2 == 0)) {
            str = str + '*';
        } else {
            str = str + ' ';
        }
    }

    console.log(str);
}
