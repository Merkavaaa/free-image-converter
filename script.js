const uploadInput = document.getElementById('uploadInput');
const settingsBlock = document.getElementById('settingsBlock');
const formatSelect = document.getElementById('formatSelect');
const qualitySlider = document.getElementById('qualitySlider');
const qualityValue = document.getElementById('qualityValue');
const qualitySettings = document.getElementById('qualitySettings');
const downloadBtn = document.getElementById('downloadBtn');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// Новые переменные для ресайза
const inputWidth = document.getElementById('inputWidth');
const inputHeight = document.getElementById('inputHeight');
const keepRatio = document.getElementById('keepRatio');

let uploadedImage = new Image();
let originalFileName = "";
let originalRatio = 1; // Пропорция картинки (ширина / высота)

qualitySlider.addEventListener('input', function() {
    qualityValue.textContent = qualitySlider.value;
});

formatSelect.addEventListener('change', function() {
    if (formatSelect.value === 'image/png') {
        qualitySettings.style.display = 'none';
    } else {
        qualitySettings.style.display = 'block';
    }
});

// Умный пересчет размеров
inputWidth.addEventListener('input', function() {
    if (keepRatio.checked && inputWidth.value) {
        inputHeight.value = Math.round(inputWidth.value / originalRatio);
    }
});

inputHeight.addEventListener('input', function() {
    if (keepRatio.checked && inputHeight.value) {
        inputWidth.value = Math.round(inputHeight.value * originalRatio);
    }
});

uploadInput.addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (!file) return;

    originalFileName = file.name.split('.')[0]; 
    const reader = new FileReader();

    reader.onload = function(e) {
        uploadedImage.src = e.target.result;
    }
    reader.readAsDataURL(file);
});

uploadedImage.onload = function() {
    // Вычисляем оригинальные пропорции
    originalRatio = uploadedImage.width / uploadedImage.height;
    
    // Подставляем оригинальные размеры в поля
    inputWidth.value = uploadedImage.width;
    inputHeight.value = uploadedImage.height;

    // Показываем настройки и кнопку
    settingsBlock.style.display = 'block';
    downloadBtn.style.display = 'block';
};

downloadBtn.addEventListener('click', function() {
    const format = formatSelect.value;
    let extension = format.split('/')[1];
    if (extension === 'jpeg') extension = 'jpg';

    const quality = parseInt(qualitySlider.value) / 100;

    // Задаем холсту НОВЫЕ размеры из полей ввода
    const newWidth = parseInt(inputWidth.value) || uploadedImage.width;
    const newHeight = parseInt(inputHeight.value) || uploadedImage.height;
    
    canvas.width = newWidth;
    canvas.height = newHeight;

    // Рисуем картинку с новыми размерами
    ctx.drawImage(uploadedImage, 0, 0, newWidth, newHeight);

    const dataUrl = canvas.toDataURL(format, quality);
    
    const link = document.createElement('a');
    link.download = `${originalFileName}_${newWidth}x${newHeight}.${extension}`;
    link.href = dataUrl;
    link.click(); 
});