'use client'
import React, { useState, useMemo } from 'react'

function calculateMonthlyPayment(loanAmount, annualInterest, years) {
  const monthlyRate = annualInterest / 12 / 100
  const n = years * 12
  if (monthlyRate === 0) return loanAmount / n
  const numerator = loanAmount * monthlyRate * Math.pow(1 + monthlyRate, n)
  const denominator = Math.pow(1 + monthlyRate, n) - 1
  return numerator / denominator
}

export default function CalculatorForm() {
  const [homePrice, setHomePrice] = useState(300000)
  const [downPayment, setDownPayment] = useState(60000)
  const [interestRate, setInterestRate] = useState(6.5)
  const [termYears, setTermYears] = useState(30)
  const [annualTaxes, setAnnualTaxes] = useState(3180)
  const [zip, setZip] = useState('421005')

  const loanAmount = Math.max(0, homePrice - downPayment)

  const result = useMemo(() => {
    const monthlyPI = calculateMonthlyPayment(loanAmount, interestRate, termYears)
    const monthlyTaxes = (annualTaxes || 0) / 12
    const monthlyPayment = monthlyPI + monthlyTaxes
    const totalPayments = monthlyPayment * termYears * 12
    const totalInterest = totalPayments - loanAmount - annualTaxes * termYears
    return {
      monthlyPayment: Number(monthlyPayment.toFixed(2)),
      loanAmount: Number(loanAmount.toFixed(2)),
      totalInterest: Number(totalInterest.toFixed(2))
    }
  }, [loanAmount, interestRate, termYears, annualTaxes])

  return (
    <section className="calculator card">
      <h2>Mortgage Calculator</h2>

      <div className="grid">
        <label>
          Home Price
          <input type="number" value={homePrice} onChange={e => setHomePrice(Number(e.target.value))} />
        </label>

        <label>
          Down Payment
          <input type="number" value={downPayment} onChange={e => setDownPayment(Number(e.target.value))} />
        </label>

        <label>
          Interest Rate (%)
          <input type="number" step="0.01" value={interestRate} onChange={e => setInterestRate(Number(e.target.value))} />
        </label>

        <label>
          Loan Term (years)
          <input type="number" value={termYears} onChange={e => setTermYears(Number(e.target.value))} />
        </label>

        <label>
          Annual Taxes
          <input type="number" value={annualTaxes} onChange={e => setAnnualTaxes(Number(e.target.value))} />
        </label>

        <label>
          ZIP Code
          <input type="text" value={zip} onChange={e => setZip(e.target.value)} />
        </label>
      </div>

      <div className="results">
        <div className="result-item">
          <div className="label">Estimated monthly payment</div>
          <div className="value">${result.monthlyPayment.toLocaleString('en-US')}</div>
        </div>
        <div className="result-item">
          <div className="label">Loan amount</div>
          <div className="value">${result.loanAmount.toLocaleString('en-US')}</div>
        </div>
        <div className="result-item">
          <div className="label">Total interest (approx.)</div>
          <div className="value">${result.totalInterest.toLocaleString('en-US')}</div>
        </div>
      </div>
    </section>
  )
}
 