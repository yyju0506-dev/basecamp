document.addEventListener('DOMContentLoaded', () => {
  const generateButton = document.getElementById('generateLotto');
  const lottoNumbersDiv = document.getElementById('lottoNumbers');

  generateButton.addEventListener('click', () => {
    const lottoNumbers = generateUniqueRandomNumbers(6, 1, 45);
    displayLottoNumbers(lottoNumbers);
  });

  function generateUniqueRandomNumbers(count, min, max) {
    const numbers = new Set();
    while (numbers.size < count) {
      const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
      numbers.add(randomNumber);
    }
    return Array.from(numbers).sort((a, b) => a - b);
  }

  function displayLottoNumbers(numbers) {
    lottoNumbersDiv.innerHTML = ''; // Clear previous numbers
    numbers.forEach(number => {
      const span = document.createElement('span');
      span.textContent = number;
      lottoNumbersDiv.appendChild(span);
    });
  }
});