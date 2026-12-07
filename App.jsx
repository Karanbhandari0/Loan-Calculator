import React, { useMemo, useState } from "react";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function calculateEmi(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) return principal / months;

  const growth = (1 + monthlyRate) ** months;
  return (principal * monthlyRate * growth) / (growth - 1);
}

function App() {
  const [amount, setAmount] = useState("2500000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("20");

  const result = useMemo(() => {
    const principal = Number(amount);
    const annualRate = Number(rate);
    const years = Number(tenure);

    const errors = {
      amount:
        !amount.trim() || !Number.isFinite(principal) || principal <= 0
          ? "Enter a loan amount greater than 0."
          : "",
      rate:
        !rate.trim() ||
        !Number.isFinite(annualRate) ||
        annualRate < 0 ||
        annualRate > 100
          ? "Enter a rate between 0% and 100%."
          : "",
      tenure:
        !tenure.trim() ||
        !Number.isFinite(years) ||
        years < 1 / 12 ||
        years > 50
          ? "Enter a tenure between 1 month and 50 years."
          : "",
    };

    if (Object.values(errors).some(Boolean)) return { errors };

    const months = Math.round(years * 12);
    const emi = calculateEmi(principal, annualRate, months);
    const total = emi * months;

    if (!Number.isFinite(emi) || !Number.isFinite(total)) {
      return { errors: { amount: "This loan amount is too large to calculate." } };
    }

    return {
      emi,
      totalInterest: total - principal,
      totalPayment: total,
      errors,
    };
  }, [amount, rate, tenure]);

  const errors = result?.errors ?? {};
  const isValid = result && Object.values(errors).every((error) => !error);

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Clearpath home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M4 17.5 9.2 12l3.7 3.5L20 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M15.5 7H20v4.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          clearpath
        </a>
        <span className="topbar-note">A clearer way to plan</span>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <span className="eyebrow">
          <span className="eyebrow-dot" />
          YOUR MONEY, IN FOCUS
        </span>
        <h1 id="page-title">
          Plan your next
          <br />
          <span>big move.</span>
        </h1>
        <p>Get a clear picture of your monthly payments before you commit.</p>
      </section>

      <section className="calculator" aria-label="Loan EMI calculator">
        <div className="form-panel">
          <div className="panel-heading">
            <div>
              <span className="step-label">THE DETAILS</span>
              <h2>Set up your loan</h2>
            </div>
            <span className="heading-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 8.5h16M7 4.5v4m10-4v4M5.5 6.5h13A1.5 1.5 0 0 1 20 8v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19V8a1.5 1.5 0 0 1 1.5-1.5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 12.5h.01M12 12.5h.01M16 12.5h.01M8 16h.01M12 16h.01"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </div>

          <div className="field">
            <label htmlFor="amount">Loan amount</label>
            <div className={`input-wrap ${errors.amount ? "has-error" : ""}`}>
              <span className="input-prefix" aria-hidden="true">
                ₹
              </span>
              <input
                id="amount"
                type="number"
                min="1"
                step="1000"
                inputMode="decimal"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                aria-invalid={Boolean(errors.amount)}
                aria-describedby={errors.amount ? "amount-error" : "amount-help"}
              />
            </div>
            {errors.amount ? (
              <p className="error-message" id="amount-error" role="alert">
                {errors.amount}
              </p>
            ) : (
              <p className="field-help" id="amount-help">
                The amount you plan to borrow
              </p>
            )}
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="rate">Interest rate</label>
              <div className={`input-wrap ${errors.rate ? "has-error" : ""}`}>
                <input
                  id="rate"
                  type="number"
                  min="0"
                  max="100"
                  step="0.05"
                  inputMode="decimal"
                  value={rate}
                  onChange={(event) => setRate(event.target.value)}
                  aria-invalid={Boolean(errors.rate)}
                  aria-describedby={errors.rate ? "rate-error" : undefined}
                />
                <span className="input-suffix" aria-hidden="true">
                  % <span className="suffix-divider" /> p.a.
                </span>
              </div>
              {errors.rate && (
                <p className="error-message" id="rate-error" role="alert">
                  {errors.rate}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="tenure">Loan tenure</label>
              <div className={`input-wrap ${errors.tenure ? "has-error" : ""}`}>
                <input
                  id="tenure"
                  type="number"
                  min="0.08333333333333333"
                  max="50"
                  step="any"
                  inputMode="decimal"
                  value={tenure}
                  onChange={(event) => setTenure(event.target.value)}
                  aria-invalid={Boolean(errors.tenure)}
                  aria-describedby={errors.tenure ? "tenure-error" : undefined}
                />
                <span className="input-suffix">years</span>
              </div>
              {errors.tenure && (
                <p className="error-message" id="tenure-error" role="alert">
                  {errors.tenure}
                </p>
              )}
            </div>
          </div>

          <div className="assumption">
            <span className="info-icon" aria-hidden="true">
              i
            </span>
            <p>
              Your EMI is calculated at a fixed interest rate for the full
              tenure.
            </p>
          </div>
        </div>

        <aside className="results-panel" aria-live="polite">
          <div className="results-top">
            <span className="step-label">YOUR ESTIMATE</span>
            <span className="live-badge">
              <span /> LIVE
            </span>
          </div>
          <p className="result-caption">Your monthly EMI</p>
          <p className="emi-value">
            {isValid ? currency.format(result.emi) : "—"}
          </p>
          <p className="result-subtitle">
            {isValid
              ? `for ${Math.round(Number(tenure) * 12)} monthly payments`
              : "Enter valid loan details to see your estimate"}
          </p>

          <div className="result-divider" />

          <div className="result-row">
            <span className="result-label">
              <span className="result-dot interest-dot" />
              Total interest
            </span>
            <strong>
              {isValid ? currency.format(result.totalInterest) : "—"}
            </strong>
          </div>
          <div className="result-row">
            <span className="result-label">
              <span className="result-dot principal-dot" />
              Total amount payable
            </span>
            <strong>
              {isValid ? currency.format(result.totalPayment) : "—"}
            </strong>
          </div>

          {isValid && (
            <div className="split-bar" aria-label="Principal and interest breakdown">
              <span
                className="principal-segment"
                style={{
                  width: `${(Number(amount) / result.totalPayment) * 100}%`,
                }}
              />
              <span className="interest-segment" />
            </div>
          )}
          <div className="legend">
            <span>
              <i className="legend-principal" /> Principal
            </span>
            <span>
              <i className="legend-interest" /> Interest
            </span>
          </div>

          <p className="disclaimer">
            This estimate is for illustration only. Your actual EMI may vary
            based on lender terms and fees.
          </p>
        </aside>
      </section>

      <footer className="page-footer">
        <span>MADE FOR CONFIDENT DECISIONS</span>
        <span className="footer-dot" />
        <span>ESTIMATES, NOT FINANCIAL ADVICE</span>
      </footer>
    </main>
  );
}

export default App;
