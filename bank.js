const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let balance = 1000;

function checkBalance(amount) {
  return new Promise((resolve, reject) => {
    console.log("Checking balance...");
    setTimeout(() => {
    if (balance >= amount) {
      resolve(`✅ Sufficient balance. You currently have ₱${balance}.`);
    } else {
      reject(`❌ Error: Insufficient funds. Your current balance is only ₱${balance}.`);
    }
    }, 1000);
  });
}

function deductAmount(amount) {
  return new Promise((resolve, reject) => {
    console.log("Deducting amount...");
    setTimeout(() => {
    if (balance >= amount) {
      balance -= amount;
      resolve(`✅ Amount deducted: ₱${amount}. New balance: ${balance}`);
    } else {
      reject("❌ Error: Deduction failed. Insufficient funds.");
    }
    }, 1000);
  });
}

function confirmTransaction() {
  return new Promise((resolve, reject) => {
    console.log("Confirming transaction...");
    setTimeout(() => {
      const isSuccess = Math.random() > 0.01;
      if (isSuccess) {
        resolve("✅ Transaction complete.");
      } else {
        reject("❌ Error: Transaction confirmation failed. Please try again.");
      }
    }, 1000);
  });
}

function startTransaction() {
  rl.question("\nEnter the amount you want to transfer (or type 'exit' to quit): ₱", (input) => {
    if (input.toLowerCase() === "exit") {
      console.log("👋 Thank you for using our Bank Transaction Simulator.");
      rl.close();
      return;
    }

    const transferAmount = parseFloat(input);
    if (isNaN(transferAmount) || transferAmount <= 0) {
      console.log("❌ Invalid amount. Please enter a positive number.");
      return startTransaction();
    }

    checkBalance(transferAmount)
      .then((msg) => {
        console.log(msg);
        return deductAmount(transferAmount);
      })
      .then((msg) => {
        console.log(msg);
        return confirmTransaction();
      })
      .then((msg) => {
        console.log(msg);
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        startTransaction(); // loop again
      });
  });
}

startTransaction();