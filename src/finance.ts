export namespace Finance {
  export class LoanCalculator {
    principal: number;
    annualRate: number;
    years: number;

    constructor(principal: number, annualRate: number, years: number) {
      this.principal = principal;
      this.annualRate = annualRate;
      this.years = years;
    }

    calculateMonthlyPayment(): number {
      const monthlyRate = this.annualRate / 12 / 100;
      const months = this.years * 12;
      const factor = Math.pow(1 + monthlyRate, months);
      return (this.principal * (monthlyRate * factor)) / (factor - 1);
    }
  }

  export class TaxCalculator {
    calculateIncomeTax(income: number, taxRate: number = 30): number {
      // процентная ставка допустим 30% по умолчанию
      return (income * taxRate) / 100;
    }
  }
}
