export function renderTransactions(transactions) {

  console.log(transactions);
  // get the transaction list element
  const transactionList = document.getElementById('transaction-list');
  // clear the transaction list before rendering
  transactionList.innerHTML = '';

  
  // variable to store all transaction list items as a string
  let allTransactions = '';

    transactions.forEach((transaction) => {
    //   determine the sign of the transaction amount based on its type
        const sing = transaction.type === 'expense' ? '-' : '+';
        const color = transaction.type === 'expense' ? 'text-red-500' : 'text-green-500';

    allTransactions += `<li class="flex justify-between items-center bg-slate-700 p-3 rounded-lg mb-2">
            <span>${transaction.description}</span>
            <span class="${color} text-lg font-bold">${sing}${transaction.amount}</span>
        </li>
        `;
  });
  transactionList.innerHTML = allTransactions;
  console.log(allTransactions);
}
