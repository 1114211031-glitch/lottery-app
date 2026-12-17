const drawBtn = document.getElementById('drawBtn');
const optionsInput = document.getElementById('optionsInput');
const resultBox = document.getElementById('resultBox');

optionsInput.value = "珍珠奶茶\n滷肉飯\n牛肉麵\n義大利麵\n日式拉麵";

drawBtn.addEventListener('click', () => {
  const options = optionsInput.value
    .split('\n')
    .map(item => item.trim())
    .filter(item => item !== '');

  if (options.length === 0) {
    resultBox.classList.remove('winner');
    resultBox.textContent = '請先輸入至少一個選項！';
    return;
  }

  resultBox.classList.remove('winner');
  drawBtn.disabled = true;
  let count = 0;

  const timer = setInterval(() => {
    const tempIndex = Math.floor(Math.random() * options.length);
    resultBox.textContent = `抽籤中：${options[tempIndex]}...`;
    count++;

    if (count >= 12) {
      clearInterval(timer);
      const finalIndex = Math.floor(Math.random() * options.length);
      resultBox.textContent = `抽中了：${options[finalIndex]}！`;
      resultBox.classList.add('winner');
      drawBtn.disabled = false;
    }
  }, 80);
});