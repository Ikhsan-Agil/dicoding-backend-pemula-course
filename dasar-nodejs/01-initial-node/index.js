let sum = 0;

const scores = [90, 85, 80, 95, 88, 75, 90, 92, 85, 87];

for (let i = 0; i < scores.length; i++) {
    sum += scores[i];
}

const average = sum / scores.length;

console.log(`average score: ${average}`);