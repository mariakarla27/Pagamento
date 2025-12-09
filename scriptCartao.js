document.addEventListener('DOMContentLoaded', function() {
    // Referência aos elementos <select>
    const selectDay = document.getElementById('expiry-day');
    const selectYear = document.getElementById('expiry-year');

    // 1. Preencher os Dias (01 a 31)
    function populateDays() {
        for (let i = 1; i <= 31; i++) {
            // Garante o formato com dois dígitos (ex: "01", "15")
            const day = String(i).padStart(2, '0'); 
            const option = document.createElement('option');
            option.value = day;
            option.textContent = day;
            selectDay.appendChild(option);
        }
    }

    // 2. Preencher os Anos (De 2010 até o ano atual)
    function populateYears() {
        const currentYear = 2045;
        const startYear = 2010;

        for (let i = startYear; i <= currentYear; i++) {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = i;
            selectYear.appendChild(option);
        }
    }

    // Executa as funções
    populateDays();
    populateYears();
});