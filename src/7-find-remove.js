/* 
Analyze the following code. Explain what happens when the function is called. Then, identify the bug and fix it.

The function `findAndRemove` takes an array `arr` and a `target` value.
It finds the index of `target` in the array using `arr.indexOf(target)`.
Then it calls `arr.splice(index, 1)` to remove the element at that index.
Finally, it returns the modified array.

If the `target` is ot found in the array, `arr.indexOf(target)` returns `-1`.
Calling `arr.splice(-1, 1)` removes the last element of the array, even though the target doesn't exist. 

The bug is - not checking whether `indexOf` actually found the target before calling `splice`.
`splice` with `-1` removes the last item, causing incorrect behavior.

*/
const findAndRemove = (arr, target) => {
  const index = arr.indexOf(target);
  if (index >= 0) {
    arr.splice(index, 1);
  }
  return arr;
}

const items = ["apple", "banana", "orange"];
findAndRemove(items, "grape");
console.log(items); // This should print ["apple", "banana", "orange"]
