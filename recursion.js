function fibs(num){
    let output = [];
    for(let i = 0; i < num; i++){
        if(i<2){
            output.push(i);
        }
        else{
            const n1 = output.at(i-1);
            const n2 = output.at(i-2);
            output.push(n1 + n2);
        }
    }
    return output;
}

//console.log(fibs(8));

function fibsRec(num){
    if(num < 0){
        //output = [num].concat(output);
        return [];
    }
    else if(num == 0){
        //output = [num].concat(output);
        return [0];
    }
    else{
        //output = [num].concat(fibsRec(num - 1)).concat(fibsRec(num - 2))
        return (fibsRec(num - 1) + fibsRec(num - 2)).concat(fibsRec(num - 2));
    }
}

console.log(fibsRec(1));