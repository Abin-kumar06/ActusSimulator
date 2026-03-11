export function monthsBetween(d1, d2) {
    const s = new Date(d1), e = new Date(d2);
    return (e.getFullYear() - s.getFullYear()) * 12 + (e.getMonth() - s.getMonth());
}

export function addMonths(dateStr, n) {
    const d = new Date(dateStr);
    d.setMonth(d.getMonth() + n);
    return d.toISOString().slice(0, 10);
}

export function fmtMoney(n) {
    return '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function getFreqMonths(code) {
    const map = { 'P1ML0': 1, 'P3ML0': 3, 'P6ML0': 6, 'P1YL0': 12 };
    return map[code] || 1;
}

export function simulateCashflows(contractData) {
    const p = contractData.loanAmount;
    const rate = contractData.interestRate / 100;
    const freq = getFreqMonths(contractData.payFreq);
    const totalMonths = monthsBetween(contractData.startDate, contractData.maturityDate);
    // Add safeguard for NaN or 0 periods
    const periods = Math.max(1, Math.round(totalMonths / freq) || 1);
    const periodicRate = rate * freq / 12;
    const type = contractData.loanType;

    const cashflows = [];

    if (type === 'PAM') {
        const intAmt = p * periodicRate;
        for (let i = 1; i <= periods; i++) {
            const date = addMonths(contractData.startDate, i * freq);
            const isLast = i === periods;
            cashflows.push({
                period: i,
                date,
                type: isLast ? 'MD' : 'IP',
                interest: Math.round(intAmt * 100) / 100,
                principal: isLast ? p : 0,
                total: Math.round((intAmt + (isLast ? p : 0)) * 100) / 100,
                balance: isLast ? 0 : p
            });
        }
    } else if (type === 'ANN') {
        let installment;
        if (periodicRate === 0) {
            installment = p / periods;
        } else {
            installment = p * (periodicRate * Math.pow(1 + periodicRate, periods)) /
                (Math.pow(1 + periodicRate, periods) - 1);
        }
        let balance = p;
        for (let i = 1; i <= periods; i++) {
            const date = addMonths(contractData.startDate, i * freq);
            const interest = balance * periodicRate;
            let principal = Math.min(installment - interest, balance);

            // Fix edge case for final payment rounding errors
            if (i === periods) {
                principal = balance;
            }

            balance = Math.max(0, balance - principal);
            cashflows.push({
                period: i,
                date,
                type: i === periods ? 'MD' : 'IP+PR',
                interest: Math.round(interest * 100) / 100,
                principal: Math.round(principal * 100) / 100,
                total: Math.round((interest + principal) * 100) / 100,
                balance: Math.round(balance * 100) / 100
            });
        }
    } else {
        // LAM
        const principalPayment = p / periods;
        let balance = p;
        for (let i = 1; i <= periods; i++) {
            const date = addMonths(contractData.startDate, i * freq);
            const interest = balance * periodicRate;
            const principal = i === periods ? balance : principalPayment;
            balance = Math.max(0, balance - principal);
            cashflows.push({
                period: i,
                date,
                type: i === periods ? 'MD' : 'IP+PR',
                interest: Math.round(interest * 100) / 100,
                principal: Math.round(principal * 100) / 100,
                total: Math.round((interest + principal) * 100) / 100,
                balance: Math.round(balance * 100) / 100
            });
        }
    }
    return cashflows;
}

export function runRiskAnalysis(contractData, cashflows) {
    const cs = contractData.creditScore;
    const ltv = contractData.loanAmount / contractData.collateralValue;
    const rate = contractData.interestRate;
    const defaults = contractData.prevDefaults;

    // Add a check just in case cashflows is empty
    const firstTotal = cashflows.length > 0 ? cashflows[0].total : 0;
    // const dti = (firstTotal * 12) / (contractData.loanAmount * 0.3); // Extracted from HTML, unneeded unused var

    let score = 100;
    if (cs < 600) score -= 30;
    else if (cs < 680) score -= 20;
    else if (cs < 740) score -= 10;

    if (ltv > 0.9) score -= 20;
    else if (ltv > 0.8) score -= 10;
    else if (ltv > 0.7) score -= 5;

    if (defaults >= 2) score -= 25;
    else if (defaults === 1) score -= 15;

    if (rate > 10) score -= 10;
    else if (rate > 8) score -= 5;

    if (contractData.sector === 'Real Estate') score -= 5;
    if (contractData.sector === 'Agriculture') score -= 8;

    score = Math.max(10, Math.min(95, score));

    const defaultProb = Math.round((100 - score) * 0.8);
    const expectedLoss = Math.round(contractData.loanAmount * (defaultProb / 100) * 0.45);

    let category, color, desc;
    if (score >= 75) {
        category = 'LOW RISK';
        color = 'var(--accent-success)'; // Changed to our emerald instead of hardcoded
        desc = 'Contract meets all standard credit criteria. Recommended for approval.';
    } else if (score >= 50) {
        category = 'MODERATE RISK';
        color = 'var(--accent-warn)';
        desc = 'Some risk indicators present. Additional due diligence recommended.';
    } else {
        category = 'HIGH RISK';
        color = 'var(--accent-danger)';
        desc = 'Multiple risk factors detected. Contract terms should be renegotiated.';
    }

    return { score, defaultProb, expectedLoss, category, color, ltv };
}

export function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return Math.abs(hash).toString(16).padStart(8, '0') +
        Math.abs(hash * 31).toString(16).padStart(8, '0') +
        Math.abs(hash * 17 + str.length).toString(16).padStart(8, '0') +
        Math.abs(hash * 7 + str.charCodeAt(0)).toString(16).padStart(8, '0');
}
