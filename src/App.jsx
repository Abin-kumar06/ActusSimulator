import React, { useState } from 'react';
import { Header } from './components/layout/Header';
import { PipelineTracker } from './components/ui/PipelineTracker';
import { Button } from './components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

// Steps
import { Step1ContractInput } from './components/steps/Step1ContractInput';
import { Step2Validation } from './components/steps/Step2Validation';
import { Step2ActusConversion as Step3ActusConversion } from './components/steps/Step2ActusConversion';
import { Step3Simulation as Step4Simulation } from './components/steps/Step3Simulation';
import { Step4RiskAnalysis as Step5RiskAnalysis } from './components/steps/Step4RiskAnalysis';
import { Step5Dashboard as Step6Dashboard } from './components/steps/Step5Dashboard';

// Engine
import { simulateCashflows, runRiskAnalysis } from './lib/actusEngine';

export default function App() {
    const [currentStep, setCurrentStep] = useState(1);

    // Core State
    const [contractData, setContractData] = useState({
        borrowerName: 'Rajesh Kumar',
        borrowerID: 'CUST-2024-001',
        creditScore: 650,
        borrowerType: 'Individual',
        sector: 'Real Estate',
        loanAmount: 50000,
        interestRate: 7,
        startDate: '2024-01-01',
        maturityDate: '2029-01-01',
        loanType: 'ANN',
        payFreq: 'P1ML0',
        currency: 'USD',
        collateralType: 'Property',
        collateralValue: 80000,
        loanPurpose: 'Home Purchase',
        prevDefaults: 0
    });

    const [actusJSON, setActusJSON] = useState(null);
    const [cashflows, setCashflows] = useState([]);
    const [riskData, setRiskData] = useState(null);

    // Helpers
    const updateContractData = (newData) => {
        setContractData(prev => ({ ...prev, ...newData }));
    };

    const resetAll = () => {
        setActusJSON(null);
        setCashflows([]);
        setRiskData(null);
        setCurrentStep(1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Transitions
    const handleNext = () => {
        if (currentStep === 1) {
            // Contract Input -> Validation
            setCurrentStep(2);
        }
        else if (currentStep === 2) {
            // Validation -> ACTUS Conversion
            const newActusJSON = {
                contractType: contractData.loanType,
                contractID: 'CONTRACT-' + Date.now().toString().slice(-6),
                statusDate: contractData.startDate + 'T00:00:00',
                initialExchangeDate: contractData.startDate + 'T00:00:00',
                maturityDate: contractData.maturityDate + 'T00:00:00',
                notionalPrincipal: contractData.loanAmount,
                nominalInterestRate: contractData.interestRate / 100,
                cycleOfInterestPayment: contractData.payFreq,
                dayCountConvention: 'A365',
                currency: contractData.currency,
                contractRole: 'RPA',
                _borrower: {
                    name: contractData.borrowerName,
                    id: contractData.borrowerID,
                    creditScore: contractData.creditScore,
                    sector: contractData.sector
                }
            };
            setActusJSON(newActusJSON);
            setCurrentStep(3);
        }
        else if (currentStep === 3) {
            // ACTUS -> Run Simulation
            const flows = simulateCashflows(contractData);
            setCashflows(flows);
            setCurrentStep(4);
        }
        else if (currentStep === 4) {
            // Simulation -> Run Risk
            const risk = runRiskAnalysis(contractData, cashflows);
            setRiskData(risk);
            setCurrentStep(5);
        }
        else if (currentStep === 5) {
            // Risk -> Dashboard
            setCurrentStep(6);
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handlePrev = () => {
        setCurrentStep(Math.max(1, currentStep - 1));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="relative min-h-screen">
            {/* Premium Glass Backdrop */}
            <div className="glass-sheet"></div>
            <div className="fixed inset-0 bg-dot-pattern opacity-10 pointer-events-none"></div>

            <Header />

            <main className="pt-24 pb-20 px-4 md:px-10 max-w-6xl mx-auto relative z-10 min-h-screen flex flex-col">

                {/* Institutional Title Area */}
                <div className="mb-10 text-center md:text-left pt-4">
                    <div className="inline-block px-3 py-1 bg-slate-50 border border-[var(--border-light)] text-[var(--accent-primary)] font-sans text-[10px] tracking-[0.2em] uppercase mb-4 font-bold rounded">
                        ACTUS Protocol — <span className="text-[var(--text-dim)]">Pipeline Stage</span> {String(currentStep).padStart(2, '0')}
                    </div>
                </div>

                <PipelineTracker currentStep={currentStep} />

                {/* Main Content Area with Professional Transitions */}
                <div className="flex-1 w-full mt-4 relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, y: 20, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 1.02 }}
                            transition={{
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1] // Custom quintic ease-out
                            }}
                        >
                            {currentStep === 1 && <Step1ContractInput contractData={contractData} updateContractData={updateContractData} />}
                            {currentStep === 2 && <Step2Validation contractData={contractData} onProceed={handleNext} onEdit={handlePrev} />}
                            {currentStep === 3 && <Step3ActusConversion contractData={contractData} actusJSON={actusJSON} />}
                            {currentStep === 4 && <Step4Simulation cashflows={cashflows} />}
                            {currentStep === 5 && <Step5RiskAnalysis contractData={contractData} riskData={riskData} cashflows={cashflows} />}
                            {currentStep === 6 && <Step6Dashboard
                                contractData={contractData}
                                actusJSON={actusJSON}
                                riskData={riskData}
                                cashflows={cashflows}
                                resetAll={resetAll}
                            />}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Next/Prev Actions (Hidden on Step 2 because it has its own) */}
                {currentStep !== 6 && currentStep !== 2 && (
                    <div className="mt-8 flex justify-between items-center bg-[var(--bg-surface)] p-4 rounded-xl border border-[var(--border-light)] relative z-50">
                        <Button variant="secondary" onClick={handlePrev} disabled={currentStep === 1}>
                            ← Back
                        </Button>
                        <Button variant="accent" onClick={handleNext}>
                            {currentStep === 1 && 'Analyze Contract →'}
                            {currentStep === 3 && 'Run Cash Flow Simulation →'}
                            {currentStep === 4 && 'Run Risk Analysis →'}
                            {currentStep === 5 && 'View Full Dashboard →'}
                        </Button>
                    </div>
                )}
            </main>
        </div>
    );
}
