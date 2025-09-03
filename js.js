// Birthday Cake Candles - HackerRank

function birthdayCakeCandles(candles) {
    let result = 0;
    let candle = candles[0];

    for(let i = 0; i < candles.length; i++){   
        if(candles[i] > candle) candle = candles[i]
    }
    for(let p = 0; p < candles.length; p++){   
        if(candles[p] === candle) result ++
    }

    return result

}

//Mini-Max Sum - HackerRank

function miniMaxSum(arr) {
    let min = 0;
    let max = 0;
    
    arr.sort((a,b) => a-b);
    
    for(let i = 0, o = arr.length-1; i < arr.length - 1; ++i, --o){
        min = min + arr[i];
        max = max + arr[o];
    }
    console.log(min, max)
}

//String Similarity - HackerRank

function stringSimilarity(s) {
    let result = s.length; 
    
    for(let i = 1; i < s.length; i++){
            for(let o = 0; o < s.length - i; o++){
                if(s[o] !== s[o + i]){
                    break; 
                } 
                    result = result + 1; 
            }
    }
    return result
}

//Diagonal Difference - HackerRank

function diagonalDifference(arr) {
    let firstDiagonal = 0;
    let secondDiagonal = 0;
    
    for(let i = 0; i < arr.length; i++){
        firstDiagonal = firstDiagonal + arr[i][i];
    }
    for(let o = arr.length-1, aux = 0 ; o >= 0; o--, aux++){
        secondDiagonal = secondDiagonal + arr[o][aux];
    }
    
    return Math.abs(firstDiagonal - secondDiagonal);
}

//7 kyu Figurate Numbers #2 - Pronic Number - Codewars

function isPronic(n){ 
  if(n < 0) {
    return false
  }
  if(n == 0){
    return true
  }
  
  for(let i = 1; i <= n; i++){
    if(i * (i + 1) === n){
      return true
    }
  }
  return false
}