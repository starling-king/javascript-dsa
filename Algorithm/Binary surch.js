function BS(arr, target) {
    //always sorted array, O(log n)
    let left = 0;
    let right = arr.length - 1;
    // let mid;
    while (left <= right) {
        // let mid = Math.floor((left + right) / 2);
        let mid = left + Math.floor((right - left) / 2);

        if (target < arr[mid]) {
            right = mid - 1;
        } else if (target > arr[mid]) {
            left = mid + 1;
        } else {
            return mid;
        }
    }
    return -1
}

let arr = [0, 3, 4, 5, 9, 12];

console.log(BS(arr, 4));
