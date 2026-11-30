function slidingWindow(arr,w) {   //w standsx for lenth of subarray 

    let n = arr.length
    let current = 0;

    for (let i = 0; i < w; i++) { 
        current += arr[i];
    }

    let maxx = current;

    for (let i = 1; i <= n - w; i++) {  
        current = current - arr[i - 1] + arr[i + w - 1]; //i-1= last index and i+w-1 give end most element of the subarray

        if(current>maxx) maxx=current

    }
    return maxx

}

let arr = [3,8,2,5,7,6,12]

console.log('MAX: ',slidingWindow(arr,4))