/*
 * Defines a reusable function to convert a numeric score into a letter grade.
 * The function validates the input and returns "Invalid score" for values
 * outside the valid range of 0 to 100.
 */

function calculateGrade(score) {
    // Validate that the input is a number.
    if (typeof score !== 'number' || Number.isNaN(score)) {
        return 'Invalid score';
    }

    // Validate the score range.
    if (score < 0 || score > 100) {
        return 'Invalid score';
    }

    if (score >= 90) {
        return 'A';
    } else if (score >= 80) {
        return 'B';
    } else if (score >= 70) {
        return 'C';
    } else if (score >= 60) {
        return 'D';
    }

    return 'F';
}

//prompt the user for scores interactively.
if (typeof prompt === 'function') {
    while (true) {
        const input = prompt('Enter a score between 0 and 100 (leave blank or cancel to exit):');
        if (input === null || input.trim() === '') {
            console.log('Interactive grade calculator exited.');
            break;
        }

        const score = Number(input);
        console.log(`Score: ${input} -> Grade: ${calculateGrade(score)}`);
    }
} else {
    //test cases when prompt() is not available
    const testScores = [95, 82, 73, 65, 50, -5, 105];

    testScores.forEach((score) => {
        console.log(`Score: ${score} -> Grade: ${calculateGrade(score)}`);
    });
}
