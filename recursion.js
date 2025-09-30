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

function fibsRec(num){
    if(num === 1)
        return [0]
    else if(num === 2)
        return [0,1]
    else{
        const prev = fibsRec(num-1)
        return prev.concat(prev.at(-1) + prev.at(-2) )
    }
}
/*
console.time("iteration");
console.log(fibs(100));
console.timeEnd("iteration");

console.time("recursion");
console.log(fibsRec(100));
console.timeEnd("recursion");
*/

function mergeSort(arr){
    const length = arr.length;
    //base case
    if(length <= 1)
        return arr;
    const n = Math.floor(length / 2);

    const half1 = arr.slice(0, n);
    const half2 = arr.slice(n);
    
    //merge the arrays
    const sorted1 = mergeSort(half1);
    const sorted2 = mergeSort(half2);
    
    let merged = [];
    while( sorted1[0] || sorted2[0]){
        if(sorted2[0] === undefined || sorted1[0] <= sorted2[0])
            merged.push(sorted1.shift());
        else
            merged.push(sorted2.shift());
    }
    return merged;
    
}
 let arr = [105, 79, 100, 110];
console.log(mergeSort(arr));