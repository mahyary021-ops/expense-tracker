let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
let chart = null;

function saveExpenses() {
  localStorage.setItem('expenses', JSON.stringify(expenses));
}

function addExpense() {
  const descInput = document.getElementById('desc-input');
  const amountInput = document.getElementById('amount-input');
  const categoryInput = document.getElementById('category-input');

  const desc = descInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;

  if (!desc || !amount || amount <= 0) {
    alert('Please enter a valid description and amount.');
    return;
  }

  expenses.push({ id: Date.now(), desc, amount, category });

  descInput.value = '';
  amountInput.value = '';

  saveExpenses();
  renderAll();
}

function deleteExpense(id) {
  expenses = expenses.filter(e => e.id !== id);
  saveExpenses();
  renderAll();
}

function renderAll() {
  renderList();
  renderTotal();
  renderChart();
}

function renderList() {
  const list = document.getElementById('expense-list');
  const emptyMsg = document.getElementById('empty-msg');
  list.innerHTML = '';

  emptyMsg.style.display = expenses.length === 0 ? 'block' : 'none';

  expenses.slice().reverse().forEach(exp => {
    const li = document.createElement('li');

    const info = document.createElement('div');
    info.className = 'expense-info';
    const descSpan = document.createElement('span');
    descSpan.textContent = `${exp.desc} - $${exp.amount.toFixed(2)}`;
    const catSpan = document.createElement('span');
    catSpan.className = 'expense-cat';
    catSpan.textContent = exp.category;
    info.appendChild(descSpan);
    info.appendChild(catSpan);

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.onclick = () => deleteExpense(exp.id);

    li.appendChild(info);
    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

function renderTotal() {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  document.getElementById('total-amount').textContent = `$${total.toFixed(2)}`;
}

function renderChart() {
  const categories = {};
  expenses.forEach(e => {
    categories[e.category] = (categories[e.category] || 0) + e.amount;
  });

  const labels = Object.keys(categories);
  const data = Object.values(categories);
  const colors = ['#3b82f6', '#f43f5e', '#22c55e', '#eab308', '#a855f7', '#f97316'];

  const ctx = document.getElementById('expense-chart').getContext('2d');

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: colors.slice(0, labels.length)
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'bottom' }
      }
    }
  });
}

renderAll();
