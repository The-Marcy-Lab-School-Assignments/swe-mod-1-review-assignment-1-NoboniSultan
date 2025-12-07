/* 
Analyze the following code. Identify the bug and fix it. Then, below, explain what the bug was using scope terminology.

The variable `discountRate` was declared with `const` inside the if/else blocks.
Since `const` is block-scoped, `discountRate` does not exist outside of those blocks.
When the code tries to use `discountRate`, the output is undefined.
In order to fix this, we have to declare `discountRate` in the outer function scope so it is accessible both inside and after the conditional.

*/
const calculateDiscount = (price) => {
  let discountRate;

  if (price > 100) {
    discountRate = 0.1;
  } else {
    discountRate = 0.05;
  }

  const discount = price * discountRate;
  return price - discount;
}

console.log(calculateDiscount(150)); // This should print 135
