const form = document.getElementById('uploadForm');
const fileInput = document.getElementById('fileInput');
const preview = document.getElementById('preview');
const previewImg = document.getElementById('previewImg');
const result = document.getElementById('result');
const predTableBody = document.querySelector('#predTable tbody');
const topPredictionDiv = document.getElementById('topPrediction');
const submitBtn = document.getElementById('submitBtn');

fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];
  if (!file) return;
  previewImg.src = URL.createObjectURL(file);
  preview.classList.remove('hidden');
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const file = fileInput.files[0];
  if (!file) {
    alert('Please choose an image first.');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Classifying…';

  const formData = new FormData();
  formData.append('image', file);

  try {
    const resp = await fetch('/api/classify', {
      method: 'POST',
      body: formData
    });
    const data = await resp.json();
    if (!resp.ok || !data.success) {
      throw new Error(data.error || 'Request failed');
    }

    // Show top prediction
    const top = data.topPrediction;
    topPredictionDiv.innerHTML = top
      ? `<span class="badge">${top.tagName || top.label || 'Unknown'}</span> — ${((top.probability || 0) * 100).toFixed(1)}%`
      : 'No prediction returned.';

    // Fill table with predictions
    predTableBody.innerHTML = '';
    (data.predictions || []).forEach(p => {
      const tr = document.createElement('tr');
      const label = p.tagName || p.label || 'Unknown';
      const prob = ((p.probability || 0) * 100).toFixed(1) + '%';
      tr.innerHTML = `<td>${label}</td><td>${prob}</td>`;
      predTableBody.appendChild(tr);
    });

    result.classList.remove('hidden');
  } catch (err) {
    alert('Classification failed: ' + err.message);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Classify Vehicle';
  }
});
