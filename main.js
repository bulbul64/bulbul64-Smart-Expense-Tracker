import { renderTransactions } from "./machine.js";

const addTransactionBtn = document.getElementById("add-transaction-button")


// array to store transactions
let transactions = [];


// get form input elements
const descriptionInput = document.getElementById("transaction-description")
const amountInput = document.getElementById("transaction-amount")
const typeInput = document.getElementById("type")


// add event listener to the add transaction button 
addTransactionBtn.addEventListener("click", (e) => {
    e.preventDefault()
     
    // get form values from user
    const transactionDescription = descriptionInput.value
    const transactionAmount = Number(amountInput.value)
    
    // validate form inputs 
    if (transactionDescription === '' || transactionAmount === 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    // get total income and total expense and balance elements
    const totalIncome = document.getElementById('total-income');
    const totalExpense = document.getElementById('total-expense');
    const balance = document.getElementById('balance');


  // convert total income, total expense and balance values to numbers for calculations
    let totalIncomeValue = Number(totalIncome.textContent);
    let totalExpenseValue = Number(totalExpense.textContent);
    let balanceValue = Number(balance.textContent);
   
   
    
    // check if the user has enough balance to make the expense transaction
    if (typeInput.value === 'expense' && transactionAmount > balanceValue) {
      alert("You don't have enough balance to make this expense.");
      return;
    }

    
    
    // update total income or total expense based on the transaction type
    if (typeInput.value === 'income') { 
        totalIncomeValue += transactionAmount;
    } else {
        totalExpenseValue += transactionAmount;
    }

    // update balance 
  balanceValue = totalIncomeValue - totalExpenseValue;
     

    // update total income, total expense and balance elements with the new values
    totalIncome.textContent = totalIncomeValue;
    totalExpense.textContent = totalExpenseValue;
    balance.textContent = balanceValue;
 

    // create a new transaction object  
    const newTransaction = {
        description: transactionDescription,
        amount: transactionAmount,
        type: typeInput.value
    }   

    
    // add the new transaction to the transactions array and render the updated transactions list
    transactions.push(newTransaction)
    renderTransactions(transactions);
}) 