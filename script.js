function calculateBTU() {
    // Get values from the HTML inputs
    const area = parseFloat(document.getElementById('area').value);
    const people = parseInt(document.getElementById('people').value);
    const sunExposure = document.getElementById('sun').value;

    // --- Core Calculation Logic ---

    // 1. Base BTU: Area * 25 BTU/sq. ft.
    let totalBTU = area * 25;

    // 2. People Adjustment: Add 600 BTU for every person beyond the first one.
    if (people > 1) {
        const extraPeople = people - 1;
        const peopleAdjustment = extraPeople * 600;
        totalBTU += peopleAdjustment;
    }

    // 3. Sun Exposure Adjustment: Add 10% for sunny rooms.
    if (sunExposure === 'sunny') {
        const sunAdjustment = totalBTU * 0.10;
        totalBTU += sunAdjustment;
    }

    // --- Display Result ---

    const resultDiv = document.getElementById('result');
    
    if (isNaN(totalBTU) || area <= 0 || people <= 0) {
        resultDiv.textContent = "Please enter valid, positive numbers for Area and People.";
        resultDiv.style.backgroundColor = '#f8d7da'; // Light red for error
    } else {
        // Round up to the nearest whole number since AC units are rated this way
        const finalBTU = Math.ceil(totalBTU);
        
        // Suggest a common AC unit size based on the result
        let suggestion = "";
        if (finalBTU < 5000) {
            suggestion = " (Consider a small portable unit)";
        } else if (finalBTU <= 12000) {
            suggestion = " (Commonly available as a 1-ton unit)";
        } else if (finalBTU <= 18000) {
            suggestion = " (Commonly available as a 1.5-ton unit)";
        } else if (finalBTU <= 24000) {
            suggestion = " (Commonly available as a 2-ton unit)";
        } else {
            suggestion = " (May require a large 3-ton unit or multiple units)";
        }

        resultDiv.textContent = `Required Cooling Capacity: ${finalBTU} BTU/hr${suggestion}`;
        resultDiv.style.backgroundColor = '#d4edda'; // Light green for success
    }
}