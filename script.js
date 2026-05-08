let totalSalary = 0;
let expenses = [];

const salaryInput = document.getElementById("salaryInput");
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");

const salaryDisplay = document.getElementById("salaryDisplay");
const expenseDisplay = document.getElementById("expenseDisplay");
const balanceDisplay = document.getElementById("balanceDisplay");

const expenseList = document.getElementById("expenseList");

const errorMsg = document.getElementById("errorMsg");

let chart;

window.onload = function(){

  let savedSalary = localStorage.getItem("salary");

  let savedExpenses = localStorage.getItem("expenses");

  if(savedSalary){
    totalSalary = Number(savedSalary);
  }

  if(savedExpenses){
    expenses = JSON.parse(savedExpenses);
  }

  updateUI();

};

document.getElementById("saveSalaryBtn").addEventListener("click", function(){

  totalSalary = Number(salaryInput.value);

  if(totalSalary <= 0){

    errorMsg.innerText = "Enter valid salary";

    return;
  }

  localStorage.setItem("salary", totalSalary);

  errorMsg.innerText = "";

  salaryInput.value = "";

  updateUI();

});

document.getElementById("addExpenseBtn").addEventListener("click", function(){

  let name = expenseName.value;

  let amount = Number(expenseAmount.value);

  if(name === "" || amount <= 0){

    errorMsg.innerText = "Enter valid expense";

    return;
  }

  let expense = {
    id: Date.now(),
    name: name,
    amount: amount
  };

  expenses.push(expense);

  localStorage.setItem("expenses", JSON.stringify(expenses));

  expenseName.value = "";
  expenseAmount.value = "";

  errorMsg.innerText = "";

  updateUI();

});

function updateUI(){

  let totalExpenses = 0;

  expenseList.innerHTML = "";

  expenses.forEach(function(item){

    totalExpenses += item.amount;

    let li = document.createElement("li");

    li.innerHTML = `
      <span>${item.name} - ₹${item.amount}</span>

      <button class="deleteBtn" onclick="deleteExpense(${item.id})">
        Delete
      </button>
    `;

    expenseList.appendChild(li);

  });

  let balance = totalSalary - totalExpenses;

  salaryDisplay.innerText = totalSalary;

  expenseDisplay.innerText = totalExpenses;

  balanceDisplay.innerText = balance;

  createChart(totalExpenses, balance);

}

function deleteExpense(id){

  expenses = expenses.filter(function(item){

    return item.id !== id;

  });

  localStorage.setItem("expenses", JSON.stringify(expenses));

  updateUI();

}

function createChart(expense, balance){

  const ctx = document.getElementById("expenseChart");

  if(chart){
    chart.destroy();
  }

  chart = new Chart(ctx, {

    type: "pie",

    data: {

      labels: ["Expenses", "Balance"],

      datasets: [{
        data: [expense, balance]
      }]

    }

  });

}