let result = document.getElementById("result");

function check() {
  let num = parseInt(document.getElementById("num").value);
  let flag = 0;
  if (num <= 1) {
    flag = 1; // not prime
  } else {
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i == 0) {
        flag = 1; // not prime
        break;
      }
    }
  }
  if (flag === 0) {
    result.textContent = "prime number";
  } else {
    result.textContent = "not a Prime number";
  }
}
