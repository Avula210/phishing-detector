<<<<<<< HEAD
document.addEventListener('DOMContentLoaded', function () {
  const scanBtn = document.getElementById('scanBtn');
  if (!scanBtn) return;

  scanBtn.addEventListener('click', async function () {
    const url = document.getElementById('urlInput').value.trim();
    const result = document.getElementById('result');

    if (!url) {
      result.textContent = '❌ Please enter a URL.';
      result.style.color = 'red';
      return;
    }

    result.textContent = '🔎 Scanning using VirusTotal...';
    result.style.color = '#444';

    try {
      const apiKey = 'e2e79b53f8c5a71be8a0558984e40325327f0b806734c0d144ed38058b8d9d13'; // ← Replace this with your actual API key

      const scanUrl = 'https://www.virustotal.com/api/v3/urls';
      const encodedUrl = encodeURIComponent(url);

      // Submit the URL for analysis
      const submitRes = await fetch(scanUrl, {
        method: 'POST',
        headers: {
          'x-apikey': apiKey,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: `url=${encodedUrl}`
      });

      const submitData = await submitRes.json();
      const analysisId = submitData.data.id;

      // Now poll for the analysis result
      let report = null;
      let tries = 0;

      do {
        const reportRes = await fetch(`https://www.virustotal.com/api/v3/analyses/${analysisId}`, {
          headers: { 'x-apikey': apiKey }
        });

        report = await reportRes.json();

        if (report.data.attributes.status === 'completed') {
          break;
        }

        await new Promise(resolve => setTimeout(resolve, 1500)); // wait 1.5 sec
        tries++;

      } while (tries < 5); // Max ~7 seconds

      if (!report || !report.data || !report.data.attributes || !report.data.attributes.stats) {
        result.textContent = '❌ Invalid response from VirusTotal.';
        result.style.color = 'orange';
        return;
      }

      const maliciousCount = report.data.attributes.stats.malicious;

      if (maliciousCount > 0) {
        result.textContent = `⚠️ Malicious Site Detected (${maliciousCount} engines flagged it)`;
        result.style.color = 'red';
      } else {
        result.textContent = '✅ Site Appears Safe!';
        result.style.color = 'green';
      }

    } catch (err) {
      console.error(err);
      result.textContent = '❌ Error scanning URL. Try again.';
      result.style.color = 'orange';
    }
  });
});


=======
document.addEventListener('DOMContentLoaded', function () {
  const scanBtn = document.getElementById('scanBtn');
  if (!scanBtn) return;

  scanBtn.addEventListener('click', async function () {
    const url = document.getElementById('urlInput').value.trim();
    const result = document.getElementById('result');

    if (!url) {
      result.textContent = '❌ Please enter a URL.';
      result.style.color = 'red';
      return;
    }

    result.textContent = '🔎 Scanning using VirusTotal...';
    result.style.color = '#444';

    try {
      const apiKey = 'e2e79b53f8c5a71be8a0558984e40325327f0b806734c0d144ed38058b8d9d13'; // ← Replace this with your actual API key

      const scanUrl = 'https://www.virustotal.com/api/v3/urls';
      const encodedUrl = encodeURIComponent(url);

      // Submit the URL for analysis
      const submitRes = await fetch(scanUrl, {
        method: 'POST',
        headers: {
          'x-apikey': apiKey,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: `url=${encodedUrl}`
      });

      const submitData = await submitRes.json();
      const analysisId = submitData.data.id;

      // Now poll for the analysis result
      let report = null;
      let tries = 0;

      do {
        const reportRes = await fetch(`https://www.virustotal.com/api/v3/analyses/${analysisId}`, {
          headers: { 'x-apikey': apiKey }
        });

        report = await reportRes.json();

        if (report.data.attributes.status === 'completed') {
          break;
        }

        await new Promise(resolve => setTimeout(resolve, 1500)); // wait 1.5 sec
        tries++;

      } while (tries < 5); // Max ~7 seconds

      if (!report || !report.data || !report.data.attributes || !report.data.attributes.stats) {
        result.textContent = '❌ Invalid response from VirusTotal.';
        result.style.color = 'orange';
        return;
      }

      const maliciousCount = report.data.attributes.stats.malicious;

      if (maliciousCount > 0) {
        result.textContent = `⚠️ Malicious Site Detected (${maliciousCount} engines flagged it)`;
        result.style.color = 'red';
      } else {
        result.textContent = '✅ Site Appears Safe!';
        result.style.color = 'green';
      }

    } catch (err) {
      console.error(err);
      result.textContent = '❌ Error scanning URL. Try again.';
      result.style.color = 'orange';
    }
  });
});


>>>>>>> f288de6 (Added all project files and folders)
