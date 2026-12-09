let x = 5;
let y = 3;

if (x > 0 && y > 0) {
  console.log("Top right");
} else if (x < 0 && y < 0) {
  console.log("Bottom left");
} else if (x > 0 && y < 0) {
  console.log("Bottom right");
} else if (x < 0 && y > 0) {
  console.log("Top left");
} else {
  console.log("Middle");
}