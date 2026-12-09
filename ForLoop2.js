let playTime = [2, 2, 3, 3, 1, 4, 5]; // Monday - Sunday
let limit = 2;

let totalTime = 0;
let exceededCount = 0;

for (let i = 0; i < playTime.length; i++) {
  totalTime += playTime[i];

  if (playTime[i] > limit) {
    exceededCount++;
  }
}

console.log("Total time spent playing games: " + totalTime + " hours");
console.log("Number of times exceeding the limit: " + exceededCount + " times");