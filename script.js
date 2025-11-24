document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('explorer-form');
    const cityInput = document.getElementById('city');
    const countryInput = document.getElementById('country');
    const exploreBtn = document.getElementById('explore-btn');
    const btnText = exploreBtn.querySelector('.btn-text');
    const loader = exploreBtn.querySelector('.loader');
    const resultSection = document.getElementById('result-section');
    const resultContent = document.getElementById('result-content');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const city = cityInput.value.trim();
        const country = countryInput.value.trim();

        if (!city) return;

        // UI Loading State
        setLoading(true);
        resultSection.classList.add('hidden');
        resultContent.innerHTML = '';

        try {
            const response = await fetch('http://localhost:3000/api/explore', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ city, country })
            });

            if (!response.ok) {
                throw new Error('Failed to fetch data');
            }

            const data = await response.json();
            displayResults(data.result);

        } catch (error) {
            console.error('Error:', error);
            resultContent.innerHTML = `<p style="color: #ef4444;">Error: ${error.message}. Please make sure the backend is running.</p>`;
            resultSection.classList.remove('hidden');
        } finally {
            setLoading(false);
        }
    });

    function setLoading(isLoading) {
        if (isLoading) {
            btnText.classList.add('hidden');
            loader.classList.remove('hidden');
            exploreBtn.disabled = true;
        } else {
            btnText.classList.remove('hidden');
            loader.classList.add('hidden');
            exploreBtn.disabled = false;
        }
    }

    function displayResults(markdownText) {
        // Simple markdown to HTML conversion (for basic formatting)
        // In a real app, use a library like marked.js
        let html = markdownText
            .replace(/^### (.*$)/gim, '<h3>$1</h3>')
            .replace(/^## (.*$)/gim, '<h2>$1</h2>')
            .replace(/^# (.*$)/gim, '<h1>$1</h1>')
            .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
            .replace(/\*(.*)\*/gim, '<em>$1</em>')
            .replace(/\n/gim, '<br>');

        resultContent.innerHTML = html;
        resultSection.classList.remove('hidden');
    }
});
