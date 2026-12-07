# Loan EMI Calculator

A responsive React calculator for estimating a loan's monthly EMI, total interest, and total amount payable. It uses the standard reducing-balance EMI formula and updates as you edit the loan details.

## Run locally

```sh
npm install
npm run dev
```

Enter a loan amount in rupees, the annual interest rate (0–100%), and the tenure in years (up to 50). Fractional years are rounded to the nearest month. A zero-interest loan is supported. Invalid values are shown inline and are not used in the estimate.

The result is an estimate for illustration only; actual lender terms and fees may change the payment.

## Build

```sh
npm run build
```
