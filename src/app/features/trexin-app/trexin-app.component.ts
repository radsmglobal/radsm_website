import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoMetaService } from '../../core/services/seo-meta.service';

interface AppFeature {
  title: string;
  description: string;
  icon: string;
}

interface UsageFeature {
  title: string;
  usageDetails: string[];
}

@Component({
  selector: 'radsm-trexin-app',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './trexin-app.component.html',
  styleUrl: './trexin-app.component.scss'
})
export class TrexinAppComponent {
  readonly features: AppFeature[] = [
    {
      title: 'Offline-First Reliability',
      description: 'Engineered to function entirely offline. Transactions, accounts, and budgets are saved locally to IndexedDB, providing instantaneous updates without network dependency.',
      icon: 'database'
    },
    {
      title: 'Granular Transaction Management',
      description: 'Log and monitor income and expenses with nested categories, custom subcategories, payment methods, transaction notes, and flexible date-range filters.',
      icon: 'receipt'
    },
    {
      title: 'Budget Controls',
      description: 'Define limits per expense category with real-time budget utilization meters, active progress tracking, and warning cues when spending approaches limits.',
      icon: 'calculator'
    },
    {
      title: 'MyDebits Record Manager',
      description: 'Track loans, personal debts, credit card balances, EMIs, and direct repayments with specialized debt-load indicators and health ratios.',
      icon: 'file-invoice-dollar'
    },
    {
      title: 'Visual Insights & Analytics',
      description: 'Explore trends over time, category percentages, subcategory depth, and payment method allocations through high-performance dynamic charts.',
      icon: 'chart-pie'
    },
    {
      title: 'Secure Local Backups',
      description: 'Maintain absolute ownership of your financial records. Export all transactions directly to CSV or generate a complete JSON database backup to store locally.',
      icon: 'shield-alt'
    }
  ];

  readonly usageModules: UsageFeature[] = [
    {
      title: 'Income & Expense Logging',
      usageDetails: [
        'Add, edit, or remove transactions instantly using the quick-access floating action button (FAB).',
        'Capture key transaction parameters: amount, date, description, category, optional subcategory, payment type, notes, and tags.',
        'Use the advanced search and multi-filter system to quickly isolate transactions by date range, type, amount, or custom category.'
      ]
    },
    {
      title: 'Dynamic Budgeting & Progress Meters',
      usageDetails: [
        'Establish custom expense limits mapped to specific categories (e.g., Groceries, Transport, Entertainment).',
        'Configure budgets over weekly, monthly, or yearly rolling cycles to match your income patterns.',
        'Monitor active spending via visual color-coded progress bars that warn you as you near budget exhaustion.'
      ]
    },
    {
      title: 'MyDebits Outstanding Ledger',
      usageDetails: [
        'Create outstanding records for credit cards, EMIs, mortgage facilities, or personal cash loans.',
        'Define lender information, principal amounts, interest rates, total tenure, and monthly EMI due dates.',
        'Directly associate repayment entries with outstanding loans to automatically reduce the principal balance and calculate progress.'
      ]
    },
    {
      title: 'Wealth Management & Savings Goals',
      usageDetails: [
        'Track and calculate live Net Worth by balancing recorded assets (cash, bank accounts, properties, investments) against active liabilities from the debt ledger.',
        'Define specific savings objectives (e.g., Emergency Fund, Vacation) with target amounts and dates.',
        'Allocate savings contributions dynamically to watch progressive progress ring gauges update in real-time.'
      ]
    },
    {
      title: 'Analytics & Dynamic Visual Reports',
      usageDetails: [
        'Review high-level metrics including average daily expenses, balance ratios, and overall savings rates.',
        'Generate interactive line graphs tracking monthly trends across income vs. expenses.',
        'Inspect breakdown charts representing expenditures categorized by payment methods (Cash, Card, UPI) and custom tags.'
      ]
    },
    {
      title: 'Preferences & Local Storage Exports',
      usageDetails: [
        'Switch seamlessly between Light, Dark, or System-matching themes.',
        'Select from 15 global currencies with customizable symbols and decimal formats.',
        'Generate complete JSON backup files to store in local folders or export data as a structured CSV spreadsheet.'
      ]
    }
  ];

  constructor(private readonly seo: SeoMetaService) {
    this.seo.update({
      title: 'Trexin App | Offline-First Income & Expense Tracker | Radsm Softwares',
      description: 'Trexin is an enterprise-grade offline-first personal finance application developed by Radsm Softwares, featuring secure budgets, debt tracking, and native-quality execution.',
      routePath: '/trexin-app'
    });
  }
}
