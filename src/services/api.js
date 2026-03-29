export const mockCustomers = [
  { id: "C101", name: "James Whitfield",    age: 45, segment: "Premium",  risk: 0.92, level: "HIGH",   reasons: ["Low transactions", "High complaints", "Inactive 90 days"], action: "Call Customer",  lastContact: "2024-01-10", accountAge: 8,  balance: 1200  },
  { id: "C102", name: "Sandra Okafor",      age: 38, segment: "Standard", risk: 0.78, level: "HIGH",   reasons: ["Missed payments", "Low balance", "Overdraft history"],    action: "Send Offer",    lastContact: "2024-02-14", accountAge: 3,  balance: 340   },
  { id: "C103", name: "Michael Torres",     age: 52, segment: "Premium",  risk: 0.65, level: "MEDIUM", reasons: ["Reduced usage", "No recent login"],                       action: "Send Email",    lastContact: "2024-03-01", accountAge: 12, balance: 8700  },
  { id: "C104", name: "Priya Nair",         age: 29, segment: "Standard", risk: 0.55, level: "MEDIUM", reasons: ["Competitor inquiry", "Low engagement"],                   action: "Send SMS",      lastContact: "2024-03-18", accountAge: 2,  balance: 2100  },
  { id: "C105", name: "David Chen",         age: 34, segment: "Business", risk: 0.48, level: "MEDIUM", reasons: ["Occasional complaints", "Reduced deposits"],              action: "Send Email",    lastContact: "2024-03-22", accountAge: 5,  balance: 15400 },
  { id: "C106", name: "Amelia Brooks",      age: 61, segment: "Premium",  risk: 0.22, level: "LOW",    reasons: ["Regular transactions"],                                   action: "No Action",     lastContact: "2024-04-01", accountAge: 20, balance: 42000 },
  { id: "C107", name: "Kevin Osei",         age: 27, segment: "Standard", risk: 0.18, level: "LOW",    reasons: ["Active user", "Good balance"],                            action: "No Action",     lastContact: "2024-04-05", accountAge: 1,  balance: 5600  },
  { id: "C108", name: "Rachel Nguyen",      age: 43, segment: "Business", risk: 0.85, level: "HIGH",   reasons: ["Account dormant", "Multiple complaints", "Fee disputes"], action: "Call Customer",  lastContact: "2024-01-28", accountAge: 7,  balance: 890   },
  { id: "C109", name: "Thomas Adeyemi",     age: 55, segment: "Premium",  risk: 0.12, level: "LOW",    reasons: ["Loyal customer", "High balance"],                         action: "No Action",     lastContact: "2024-04-08", accountAge: 18, balance: 98000 },
  { id: "C110", name: "Fatima Al-Hassan",   age: 31, segment: "Standard", risk: 0.60, level: "MEDIUM", reasons: ["Reduced deposits", "Low activity"],                       action: "Send Offer",    lastContact: "2024-03-10", accountAge: 4,  balance: 3200  },
  { id: "C111", name: "George Papadopoulos",age: 48, segment: "Business", risk: 0.88, level: "HIGH",   reasons: ["Closed savings account", "No transactions"],              action: "Call Customer",  lastContact: "2024-01-05", accountAge: 9,  balance: 560   },
  { id: "C112", name: "Lily Zhang",         age: 36, segment: "Standard", risk: 0.30, level: "LOW",    reasons: ["Stable usage", "Consistent deposits"],                    action: "No Action",     lastContact: "2024-04-02", accountAge: 6,  balance: 11200 },
  { id: "C113", name: "Marcus Johnson",     age: 41, segment: "Premium",  risk: 0.72, level: "HIGH",   reasons: ["Frequent withdrawals", "Low balance", "Loan default risk"],action: "Send Offer",   lastContact: "2024-02-20", accountAge: 10, balance: 780   },
  { id: "C114", name: "Aisha Patel",        age: 25, segment: "Standard", risk: 0.45, level: "MEDIUM", reasons: ["Infrequent logins", "No savings account"],                action: "Send SMS",      lastContact: "2024-03-28", accountAge: 1,  balance: 1800  },
  { id: "C115", name: "Robert Kimani",      age: 58, segment: "Premium",  risk: 0.08, level: "LOW",    reasons: ["Premium customer", "High engagement", "Referral source"], action: "No Action",     lastContact: "2024-04-09", accountAge: 22, balance: 125000},
  { id: "C116", name: "Sophie Müller",      age: 33, segment: "Business", risk: 0.69, level: "MEDIUM", reasons: ["Reduced business transactions", "Support tickets"],        action: "Send Email",    lastContact: "2024-03-05", accountAge: 3,  balance: 22000 },
  { id: "C117", name: "Carlos Rivera",      age: 39, segment: "Standard", risk: 0.81, level: "HIGH",   reasons: ["Missed 3 payments", "Account warning issued"],             action: "Call Customer",  lastContact: "2024-02-01", accountAge: 5,  balance: 210   },
  { id: "C118", name: "Yuki Tanaka",        age: 44, segment: "Premium",  risk: 0.15, level: "LOW",    reasons: ["Consistent saver", "No complaints"],                      action: "No Action",     lastContact: "2024-04-07", accountAge: 14, balance: 67000 },
  { id: "C119", name: "Blessing Eze",       age: 30, segment: "Standard", risk: 0.53, level: "MEDIUM", reasons: ["Switched primary bank", "Low deposits"],                  action: "Send Offer",    lastContact: "2024-03-15", accountAge: 2,  balance: 4100  },
  { id: "C120", name: "Ivan Petrov",        age: 50, segment: "Business", risk: 0.91, level: "HIGH",   reasons: ["Business account inactive", "Pending disputes", "High churn signal"], action: "Call Customer", lastContact: "2024-01-20", accountAge: 6, balance: 430 },
];

export const mockAlerts = [
  { id: 1, type: "HIGH",   title: "Critical Churn Risk",       message: "C101 James Whitfield has 92% churn probability. Immediate call required.",  time: "2 min ago",  read: false },
  { id: 2, type: "HIGH",   title: "Account Dormant",           message: "C120 Ivan Petrov — business account inactive for 60+ days.",                 time: "15 min ago", read: false },
  { id: 3, type: "MEDIUM", title: "Payment Missed",            message: "C117 Carlos Rivera missed 3rd consecutive payment.",                          time: "1 hr ago",   read: false },
  { id: 4, type: "LOW",    title: "Engagement Drop",           message: "C103 Michael Torres login frequency dropped 40% this month.",                 time: "3 hrs ago",  read: true  },
  { id: 5, type: "LOW",    title: "Offer Accepted",            message: "C119 Blessing Eze accepted the retention offer. Risk reduced.",               time: "5 hrs ago",  read: true  },
  { id: 6, type: "MEDIUM", title: "Support Ticket Escalated",  message: "C116 Sophie Müller escalated support ticket to Level 2.",                    time: "Yesterday",  read: true  },
];

export const mockAnalytics = {
  monthlyChurn: {
    labels: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
    high:   [3, 4, 5, 6, 4, 5, 6],
    medium: [5, 6, 4, 7, 6, 5, 5],
    low:    [8, 7, 9, 6, 8, 9, 9],
  },
  retentionRate: [88, 85, 83, 80, 84, 86, 87],
  actionSuccess: {
    "Call Customer": 74,
    "Send Offer":    61,
    "Send Email":    45,
    "Send SMS":      52,
    "No Action":     92,
  },
  segmentRisk: {
    labels: ["Premium", "Standard", "Business"],
    avgRisk: [0.38, 0.54, 0.62],
  },
};

export const fetchCustomers = () =>
  new Promise((resolve) => setTimeout(() => resolve(mockCustomers), 900));

export const fetchAlerts = () =>
  new Promise((resolve) => setTimeout(() => resolve(mockAlerts), 300));

export const fetchAnalytics = () =>
  new Promise((resolve) => setTimeout(() => resolve(mockAnalytics), 500));
