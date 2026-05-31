const APPLIANCES = {
  kulkas: { name: 'Kulkas', power: 100, defaultHours: 24, unit: 'W' },
  tv: { name: 'Televisi', power: 150, defaultHours: 4, unit: 'W' },
  ac: { name: 'AC', power: 1000, defaultHours: 8, unit: 'W' },
  mesinCuci: { name: 'Mesin Cuci', power: 500, defaultHours: 1, unit: 'W' },
  setrika: { name: 'Setrika', power: 1000, defaultHours: 1, unit: 'W' },
  dispenser: { name: 'Dispenser', power: 350, defaultHours: 24, unit: 'W' },
  riceCooker: { name: 'Rice Cooker', power: 400, defaultHours: 1, unit: 'W' },
  laptop: { name: 'Laptop', power: 65, defaultHours: 8, unit: 'W' },
  lampu: { name: 'Lampu', power: 10, defaultHours: 12, unit: 'W' },
};

const EMISSION_FACTOR = 0.5; // kg CO2 per kWh
const DAYS_IN_MONTH = 30;

let applianceCount = 0;

function formatNumber(number, decimals = 1) {
  return number.toLocaleString('id-ID', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
  });
}

function createApplianceItem() {
  const item = document.createElement('div');
  item.className = 'appliance-item';
  
  // Create appliance select
  const select = document.createElement('select');
  select.className = 'appliance-select';
  select.innerHTML = `
      <option value="">Pilih Peralatan</option>
      ${Object.entries(APPLIANCES).map(([key, appliance]) => 
          `<option value="${key}">${appliance.name} (${formatNumber(appliance.power)} ${appliance.unit})</option>`
      ).join('')}
  `;
  
  // Create quantity input
  const quantityInput = document.createElement('input');
  quantityInput.type = 'number';
  quantityInput.className = 'appliance-input';
  quantityInput.placeholder = 'Jumlah unit';
  quantityInput.min = '1';
  quantityInput.value = '1';
  
  // Create hours input
  const hoursInput = document.createElement('input');
  hoursInput.type = 'number';
  hoursInput.className = 'appliance-input';
  hoursInput.placeholder = 'Jam/hari';
  hoursInput.min = '0';
  hoursInput.max = '24';
  
  // Create power info
  const powerInfo = document.createElement('span');
  powerInfo.className = 'power-info';
  powerInfo.textContent = '0,0 kWh/bulan';
  
  // Create delete button
  const deleteButton = document.createElement('button');
  deleteButton.className = 'delete-button';
  deleteButton.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 6h18"></path>
          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
      </svg>
  `;
  
  // Add event listeners
  select.addEventListener('change', () => {
      const appliance = APPLIANCES[select.value];
      if (appliance) {
          hoursInput.value = appliance.defaultHours;
      }
      calculateTotal();
  });
  
  hoursInput.addEventListener('input', calculateTotal);
  quantityInput.addEventListener('input', calculateTotal);
  
  deleteButton.addEventListener('click', () => {
      item.remove();
      calculateTotal();
  });
  
  // Append elements
  item.appendChild(select);
  item.appendChild(quantityInput);
  item.appendChild(hoursInput);
  item.appendChild(powerInfo);
  item.appendChild(deleteButton);
  
  return item;
}

function calculateTotal() {
  let totalKwh = 0;
  
  document.querySelectorAll('.appliance-item').forEach(item => {
      const select = item.querySelector('.appliance-select');
      const hoursInput = item.querySelector('.appliance-input[placeholder="Jam/hari"]');
      const quantityInput = item.querySelector('.appliance-input[placeholder="Jumlah unit"]');
      const powerInfo = item.querySelector('.power-info');
      
      if (select.value && hoursInput.value && quantityInput.value) {
          const appliance = APPLIANCES[select.value];
          const hours = Number(hoursInput.value);
          const quantity = Number(quantityInput.value);
          const kwhPerDay = (appliance.power * hours * quantity) / 1000; // Convert W to kW
          const kwhPerMonth = kwhPerDay * DAYS_IN_MONTH;
          
          totalKwh += kwhPerMonth;
          powerInfo.textContent = `${formatNumber(kwhPerMonth)} kWh/bulan`;
      } else {
          powerInfo.textContent = '0,0 kWh/bulan';
      }
  });
  
  document.getElementById('totalKwh').textContent = formatNumber(totalKwh);
  const emissions = totalKwh * EMISSION_FACTOR;
  document.getElementById('totalEmissions').textContent = formatNumber(emissions);
}

// Add initial appliance item
document.getElementById('appliancesList').appendChild(createApplianceItem());

// Add button event listener
document.getElementById('addAppliance').addEventListener('click', () => {
  document.getElementById('appliancesList').appendChild(createApplianceItem());
});