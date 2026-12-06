window.PORTFOLIO_PROJECTS = [
  {
    "id": "ecommerce-sales",
    "number": "01",
    "category": "Business Analytics",
    "title": "E-commerce Sales Analysis",
    "short": "Uncover revenue trends, product performance, and regional sales opportunities.",
    "description": "A business-focused analysis of e-commerce transactions to understand what drives revenue and where the business can improve performance.",
    "tools": [
      "SQL",
      "Power BI",
      "Excel"
    ],
    "status": "Case study template",
    "problem": "The business needs a clear view of sales performance across products, regions, and time periods to make better commercial decisions.",
    "questions": [
      "Which products and categories contribute the most revenue?",
      "How do revenue and order volumes change over time?",
      "Which regions have the strongest and weakest performance?",
      "What actions could improve average order value?"
    ],
    "workflow": [
      "Validate transaction records and handle missing or duplicate values.",
      "Create SQL views for revenue, orders, average order value, and category performance.",
      "Build an interactive dashboard with date, category, and region filters.",
      "Translate findings into practical merchandising and marketing recommendations."
    ],
    "insights": [
      "Track revenue alongside order volume to distinguish growth from larger baskets.",
      "Compare category contribution with margin before increasing promotional spend.",
      "Use regional performance to prioritize localized campaigns."
    ],
    "chart": "sales",
    "metrics": [
      [
        "Revenue",
        "Add verified total"
      ],
      [
        "Orders",
        "Add order count"
      ],
      [
        "Avg. order value",
        "Revenue ÷ orders"
      ],
      [
        "Top category",
        "Add category"
      ]
    ],
    "dataset": "Add your dataset source and license here.",
    "repo": "",
    "dashboard": ""
  },
  {
    "id": "hr-analytics",
    "number": "02",
    "category": "People Analytics",
    "title": "HR Analytics & Attrition",
    "short": "Explore employee attrition patterns and factors linked with retention.",
    "description": "An exploratory HR analytics case study designed to help people teams understand workforce movement and identify areas for further investigation.",
    "tools": [
      "Python",
      "Pandas",
      "Power BI"
    ],
    "status": "Case study template",
    "problem": "High employee turnover can increase recruitment costs and disrupt teams. HR needs evidence to understand where attrition is concentrated.",
    "questions": [
      "What is the overall employee attrition rate?",
      "How does attrition vary by department, tenure, and job level?",
      "Are there patterns in overtime, satisfaction, or compensation?",
      "Which employee groups may need further retention research?"
    ],
    "workflow": [
      "Audit employee records and document missing-value treatment.",
      "Use Python and Pandas for exploratory analysis and segmentation.",
      "Calculate attrition rates with clearly defined denominators.",
      "Present patterns in a dashboard while avoiding causal claims from observational data."
    ],
    "insights": [
      "Compare attrition rates, not only raw employee counts, across groups.",
      "Treat observed associations as investigation leads rather than proof of cause.",
      "Combine quantitative patterns with employee feedback before recommending policy changes."
    ],
    "chart": "hr",
    "metrics": [
      [
        "Employees",
        "Add headcount"
      ],
      [
        "Attrition rate",
        "Leavers ÷ average headcount"
      ],
      [
        "Highest segment",
        "Add segment"
      ],
      [
        "Period",
        "Add date range"
      ]
    ],
    "dataset": "Add your dataset source and license here.",
    "repo": "",
    "dashboard": ""
  },
  {
    "id": "customer-churn",
    "number": "03",
    "category": "Customer Analytics",
    "title": "Customer Churn Analysis",
    "short": "Understand customer churn, retention cohorts, and customer value.",
    "description": "A customer analytics project examining retention patterns and the characteristics of customers who discontinue a service.",
    "tools": [
      "SQL",
      "Python",
      "Statistics"
    ],
    "status": "Case study template",
    "problem": "A subscription business wants to understand customer churn and identify segments where retention initiatives may be worth testing.",
    "questions": [
      "What share of customers churn during the selected period?",
      "How does churn vary by tenure and subscription type?",
      "Which usage or service patterns correlate with churn?",
      "How should the business prioritize retention experiments?"
    ],
    "workflow": [
      "Define churn and the observation window precisely.",
      "Use SQL to create customer-level and cohort-level datasets.",
      "Explore segment differences with Python and statistical summaries.",
      "Recommend measurable retention experiments and monitoring metrics."
    ],
    "insights": [
      "Always state the churn definition and time window.",
      "Compare cohorts to account for differences in customer tenure.",
      "Evaluate retention campaigns with controlled experiments where possible."
    ],
    "chart": "churn",
    "metrics": [
      [
        "Customers",
        "Add customer count"
      ],
      [
        "Churn rate",
        "Churned ÷ eligible customers"
      ],
      [
        "Retention",
        "1 − churn rate"
      ],
      [
        "Top risk segment",
        "Add segment"
      ]
    ],
    "dataset": "Add your dataset source and license here.",
    "repo": "",
    "dashboard": ""
  },
  {
    "id": "retail-analysis",
    "number": "04",
    "category": "Market Analytics",
    "title": "Bangladesh Retail Analysis",
    "short": "Investigate retail patterns with a Bangladesh-focused market lens.",
    "description": "A locally relevant analysis concept that can combine public datasets or a clearly documented sample retail dataset to explore demand and regional patterns.",
    "tools": [
      "Python",
      "Excel",
      "Data Visualization"
    ],
    "status": "Case study template",
    "problem": "Retail operators need to understand how product demand, location, and time influence performance in their target market.",
    "questions": [
      "Which products and periods show higher demand?",
      "How do sales differ by location or store type?",
      "Are there seasonal patterns worth planning for?",
      "What data limitations affect the conclusions?"
    ],
    "workflow": [
      "Select a credible dataset and document its coverage and limitations.",
      "Clean date, product, price, and location fields.",
      "Explore trends and compare comparable locations or periods.",
      "Build clear visuals and distinguish dataset findings from wider market claims."
    ],
    "insights": [
      "Check geographic coverage before generalizing to all of Bangladesh.",
      "Use comparable periods when reviewing seasonality.",
      "Document inflation, price, and sample-coverage limitations."
    ],
    "chart": "retail",
    "metrics": [
      [
        "Locations",
        "Add count"
      ],
      [
        "Products",
        "Add count"
      ],
      [
        "Peak period",
        "Add period"
      ],
      [
        "Coverage",
        "Add geography"
      ]
    ],
    "dataset": "Add a Bangladesh-focused open-data or retail dataset source here.",
    "repo": "",
    "dashboard": ""
  },
  {
    "id": "inventory-analysis",
    "number": "05",
    "category": "Operations Analytics",
    "title": "Inventory & Supply Chain Analysis",
    "short": "Monitor stock health, turnover, and replenishment opportunities.",
    "description": "An operations analytics project connecting sales velocity with inventory availability to help reduce stockouts and excess stock.",
    "tools": [
      "SQL",
      "Excel",
      "Power BI"
    ],
    "status": "Case study template",
    "problem": "Poor inventory visibility can tie up working capital or cause missed sales. Teams need reliable indicators for stock health.",
    "questions": [
      "Which items have low days of cover?",
      "Which products have slow or stagnant movement?",
      "How does stock turnover vary by category?",
      "Which items should be reviewed for replenishment?"
    ],
    "workflow": [
      "Combine inventory snapshots with dated sales transactions.",
      "Use SQL to calculate stock on hand, sales velocity, and turnover.",
      "Flag low-cover and slow-moving products using documented thresholds.",
      "Build an operational dashboard for regular review."
    ],
    "insights": [
      "Set reorder thresholds using lead time and demand variability.",
      "Separate seasonal slowdowns from genuinely stagnant stock.",
      "Review stockout periods because recorded sales may understate demand."
    ],
    "chart": "inventory",
    "metrics": [
      [
        "SKUs",
        "Add SKU count"
      ],
      [
        "Low-stock items",
        "Add count"
      ],
      [
        "Turnover",
        "COGS ÷ avg. inventory"
      ],
      [
        "Slow movers",
        "Add count"
      ]
    ],
    "dataset": "Add your inventory and transaction dataset source here.",
    "repo": "https://github.com/your-username/inventory-analysis",
    "dashboard": ""
  },
  {
    "id": "tesla-stock",
    "number": "06",
    "category": "Time Series Analytics",
    "title": "Tesla Stock Analysis & Forecasting",
    "short": "Analyze historical price movements and evaluate a time-series forecasting workflow.",
    "description": "An extension of a stock-analysis project using historical market data, exploratory analysis, and an LSTM forecasting experiment.",
    "tools": [
      "Python",
      "Pandas",
      "TensorFlow",
      "Matplotlib"
    ],
    "status": "Existing project — add verified results",
    "problem": "Historical market data can be explored for trends and volatility, while forecasting models must be evaluated carefully against out-of-sample data.",
    "questions": [
      "How did price and trading volume evolve over time?",
      "What do moving averages reveal about historical trends?",
      "How does the LSTM perform on unseen observations?",
      "Does the model outperform a simple baseline?"
    ],
    "workflow": [
      "Document the data source, date range, and adjusted-price fields.",
      "Perform exploratory analysis and calculate rolling indicators.",
      "Split chronologically to avoid look-ahead leakage.",
      "Compare LSTM forecasts with baseline models using MAE or RMSE."
    ],
    "insights": [
      "Use chronological validation rather than random train-test splitting.",
      "Compare against naive and moving-average baselines.",
      "Present forecasts as uncertain estimates, not investment recommendations."
    ],
    "chart": "tesla",
    "metrics": [
      [
        "Ticker",
        "TSLA"
      ],
      [
        "Data range",
        "Add date range"
      ],
      [
        "Model",
        "LSTM"
      ],
      [
        "Test RMSE",
        "Add verified result"
      ]
    ],
    "dataset": "Add the exact market data provider and dataset license here.",
    "repo": "",
    "dashboard": ""
  }
];
