import { Criterion } from './types';

export const DEFAULT_CRITERIA: Criterion[] = [
  {
    id: '1',
    name: 'Company Earnings',
    requiredValue: '>$5,000,000',
    description: 'The bidder must demonstrate a minimum annual turnover of at least 5 million USD for the last 3 fiscal years.',
    status: 'pending'
  },
  {
    id: '2',
    name: 'Past Work History',
    requiredValue: '5+ Projects',
    description: 'Completion of at least 5 similar technology infrastructure projects in the government sector.',
    status: 'pending'
  },
  {
    id: '3',
    name: 'ISO 27001 Certification',
    requiredValue: 'Required',
    description: 'Valid ISO 27001 information security management system certification.',
    status: 'pending'
  },
  {
    id: '4',
    name: 'Expert Staff Count',
    requiredValue: '20+ Engineers',
    description: 'Minimum of 20 full-time certified cloud engineers on the project team.',
    status: 'pending'
  }
];
