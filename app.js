let estimate = [];

function toggleCategory(categoryId) {
  const items = document.querySelectorAll('.items');
  items.forEach(item => item.classList.remove('active'));
  document.getElementById(categoryId).classList.add('active');
}

function addItem(name, price) {
  estimate.push({ name, price, quantity: 1 });
  updateEstimate();
}

function updateEstimate() {
  const container = document.getElementById('estimate-items');
  const estimateDiv = document.getElementById('estimate');
  
  if (estimate.length === 0) {
    estimateDiv.style.display = 'none';
    return;
  }
  
  estimateDiv.style.display = 'block';
  
  container.innerHTML = estimate.map((item, index) => `
    <div class="estimate-item">
      <span>${item.name}</span>
      <input type="number" value="${item.quantity}" min="1" 
             onchange="updateQuantity(${index}, this.value)"
             style="width: 60px; padding: 5px;">
      <span>${(item.price * item.quantity).toFixed(2)} zł</span>
      <button onclick="removeItem(${index})" style="background: #ef4444; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;">Usuń</button>
    </div>
  `).join('');
  
  const total = estimate.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  document.getElementById('total').textContent = `Suma: ${total.toFixed(2)} zł`;
}

function updateQuantity(index, quantity) {
  estimate[index].quantity = parseInt(quantity) || 1;
  updateEstimate();
}

function removeItem(index) {
  estimate.splice(index, 1);
  updateEstimate();
}

function clearEstimate() {
  if (confirm('Czy na pewno chcesz wyczyścić wycenę?')) {
    estimate = [];
    updateEstimate();
  }
}

function exportExcel() {
  const data = estimate.map(item => ({
    'Nazwa': item.name,
    'Ilość': item.quantity,
    'Cena jedn.': item.price,
    'Wartość': item.price * item.quantity
  }));
  
  const total = estimate.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  data.push({
    'Nazwa': 'SUMA',
    'Ilość': '',
    'Cena jedn.': '',
    'Wartość': total
  });
  
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Wycena");
  
  const date = new Date().toISOString().split('T')[0];
  XLSX.writeFile(wb, `wycena-${date}.xlsx`);
}
