
window.PORTFOLIO_PROJECTS = [

    // Project 01: HHS18 Alumni Community Website
    {
        id: "hhs18-alumni",
        number: "01",
        category: "Web Development",
        title: "HHS18 Alumni Community Website",
        short: "A community website for Hazrabari High School SSC 2018 alumni.",
        description: "An alumni community website with member-facing pages and Firebase-backed account and membership workflows.",
        tools: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Firebase",
            "Cloud Firestore",
            "Vercel"
        ],
        status: "Existing project",
        problem: "The alumni community needs a central online space for member information, announcements, and community updates.",
        questions: [
            "How are member accounts and approval states represented?",
            "How can members access community information?",
            "How should public and administrative content be separated?"
        ],
        workflow: [
            "Build responsive multi-page interfaces.",
            "Use Firebase Authentication and Cloud Firestore for account and community data.",
            "Implement member approval and administrative workflows.",
            "Test navigation, access states, and responsive layouts."
        ],
        insights: [
            "Clear approval states help distinguish pending and approved members.",
            "Access rules should be tested alongside every administrative workflow."
        ],
        chart: "sales",
        metrics: [
            ["Status", "Existing project · evidence links pending"],
            ["Repository", "Not supplied"],
            ["Live demo", "Not supplied"]
        ],
        dataset: "Dataset source, license, and coverage must be documented before publishing analytical findings.",
        website: "https://hhs18.vercel.app/",
        relatedLink: "",
        repo: "",
        dashboard: ""
    },

    // Project 02: Rokter Bondhon Jamalpur
    {
        id: "rokter-bondhon",
        number: "02",
        category: "Web Development",
        title: "Rokter Bondhon Jamalpur",
        short: "A website project supporting a local blood-donation community.",
        description: "A community website concept and implementation focused on presenting organization information, committee details, and ways to connect.",
        tools: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Firebase",
            "Cloud Firestore",
            "Vercel"
        ],
        status: "Existing project ",
        problem: "A local volunteer community needs an accessible web presence to communicate its mission and organization.",
        questions: [
            "How can visitors understand the organization and its activities?",
            "How should committee information be presented?",
            "How can the site remain usable on mobile devices?"
        ],
        workflow: [
            "Organize organization and committee content.",
            "Create responsive sections and navigation.",
            "Review accessibility, link destinations, and mobile layouts."
        ],
        insights: [
            "Clear information architecture makes community resources easier to find.",
            "Committee and member information should be kept current."
        ],
        chart: "sales",
        metrics: [
            ["Status", "Existing project · evidence links pending"],
            ["Repository", "Not supplied"],
            ["Live demo", "Not supplied"]
        ],
        dataset: "Dataset source, license, and coverage must be documented before publishing analytical findings.",
        website: "https://rokter-bondhon-jamalpur.vercel.app/",
        relatedLink: "",
        repo: "",
        dashboard: ""
    },

    // Project 03: Library Management System
    {
        id: "library-management",
        number: "03",
        category: "Database Projects",
        title: "Library Management System",
        short: "A PHP and MySQL project for managing library records.",
        description: "A database-backed library management project built with PHP and MySQL.",
        tools: [
            "PHP",
            "MySQL",
            "HTML",
            "CSS"
        ],
        status: "Existing project · evidence links pending",
        problem: "Library workflows need structured records for books and related management operations.",
        questions: [
            "How are records stored and retrieved?",
            "How can common management operations be handled consistently?"
        ],
        workflow: [
            "Design relational tables for core library records.",
            "Connect PHP pages to MySQL.",
            "Implement and test record-management workflows."
        ],
        insights: [
            "Consistent validation is important for reliable database records."
        ],
        chart: "sales",
        metrics: [
            ["Status", "Existing project · evidence links pending"],
            ["Repository", "Not supplied"],
            ["Live demo", "Not supplied"]
        ],
        dataset: "Dataset source, license, and coverage must be documented before publishing analytical findings.",
        website: "",
        relatedLink: "",
        repo: "",
        dashboard: ""
    },

    // Project 04: Smart Attendance Management System
    {
        id: "smart-attendance",
        number: "04",
        category: "Database Projects",
        title: "Smart Attendance Management System",
        short: "A PHP and MySQL attendance management project.",
        description: "A web-based attendance management project using PHP and MySQL; it is distinct from the RFID-based Smart Entry System.",
        tools: [
            "PHP",
            "MySQL",
            "HTML",
            "CSS"
        ],
        status: "Existing project · evidence links pending",
        problem: "Attendance information needs structured storage and accessible management workflows.",
        questions: [
            "How are attendance records organized?",
            "How can records be created, viewed, and maintained?"
        ],
        workflow: [
            "Model attendance and related records in MySQL.",
            "Build PHP interfaces for record operations.",
            "Test data validation and common workflows."
        ],
        insights: [
            "A clear database structure supports accurate attendance reporting."
        ],
        chart: "sales",
        metrics: [
            ["Status", "Existing project · evidence links pending"],
            ["Repository", "Not supplied"],
            ["Live demo", "Not supplied"]
        ],
        dataset: "Dataset source, license, and coverage must be documented before publishing analytical findings.",
        website: "",
        relatedLink: "",
        repo: "",
        dashboard: ""
    },

    // Project 05: Smart Entry System
    {
        id: "smart-entry",
        number: "05",
        category: "Web Development",
        title: "Smart Entry System",
        short: "An Arduino-based RFID entry prototype with time and event logging.",
        description: "An embedded systems project combining RFID identification, a real-time clock, LCD feedback, buzzer, and SD-card logging.",
        tools: [
            "Arduino",
            "RFID",
            "DS3231 RTC",
            "LCD",
            "Buzzer",
            "SD Card"
        ],
        status: "Existing prototype · feature evidence pending",
        problem: "An entry prototype needs to identify RFID cards and record timestamped events.",
        questions: [
            "How can RFID input be associated with a timestamp?",
            "How can the system provide local feedback and record events?"
        ],
        workflow: [
            "Read RFID card input.",
            "Use the DS3231 module for date and time.",
            "Display feedback and log events to an SD card."
        ],
        insights: [
            "Separating identification, timestamping, feedback, and logging makes the prototype easier to test."
        ],
        chart: "sales",
        metrics: [
            ["Status", "Existing prototype · feature evidence pending"],
            ["Repository", "Not supplied"],
            ["Live demo", "Not supplied"]
        ],
        dataset: "Dataset source, license, and coverage must be documented before publishing analytical findings.",
        website: "",
        relatedLink: "",
        repo: "",
        dashboard: ""
    },

    // Project 06: COCO-SSD Web Application
    {
        id: "coco-ssd",
        number: "06",
        category: "Web Development",
        title: "Vision Ai Web Application",
        short: "A browser-based object detection demonstration.",
        description: "A web application project exploring in-browser object detection using the COCO-SSD model.",
        tools: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "COCO-SSD"
        ],
        status: "Existing project · evidence links pending",
        problem: "A browser-based interface can demonstrate object detection without a dedicated native application.",
        questions: [
            "How can a model be loaded in the browser?",
            "How should detected objects be presented to the user?"
        ],
        workflow: [
            "Create a browser interface for image or camera input.",
            "Load the COCO-SSD model in the client.",
            "Display detections and confidence information where available."
        ],
        insights: [
            "User experience depends on clear loading and inference states."
        ],
        chart: "sales",
        metrics: [
            ["Status", "Existing project · evidence links pending"],
            ["Repository", "Not supplied"],
            ["Live demo", "Not supplied"]
        ],
        dataset: "Dataset source, license, and coverage must be documented before publishing analytical findings.",
        website: "https://object-detection-web-application.vercel.app/",
        relatedLink: "",
        repo: "",
        dashboard: ""
    },

    // Project 07: E-commerce Sales Analysis
    {
        id: "ecommerce-sales",
        number: "07",
        category: "Data Analytics",
        title: "E-commerce Sales Analysis",
        short: "Analyze transaction data to explore revenue, orders, product performance, and customer patterns.",
        description: "A planned portfolio case study for examining e-commerce transactions, defining business KPIs, and presenting findings with SQL, Python, and Power BI.",
        tools: [
            "Excel",
            "SQL",
            "Python",
            "Pandas",
            "Power BI"
        ],
        status: "Case study · dataset and results pending",
        problem: "A business needs a consistent view of sales performance across products, customers, and time periods.",
        questions: [
            "How do revenue and order volumes change over time?",
            "Which products or categories contribute most to sales?",
            "What are the average order value and customer patterns?"
        ],
        workflow: [
            "Document dataset source and field definitions.",
            "Clean missing, duplicate, and inconsistent records.",
            "Use SQL and Python to calculate and validate KPIs.",
            "Build a Power BI dashboard and document evidence-based findings."
        ],
        insights: [
            "Do not report performance conclusions until dataset calculations are reproducible.",
            "Revenue and order volume should be reviewed together."
        ],
        chart: "sales",
        metrics: [
            ["Status", "Case study · dataset and results pending"],
            ["Repository", "Not supplied"],
            ["Live demo", "Not supplied"]
        ],
        dataset: "Dataset source, license, and coverage must be documented before publishing analytical findings.",
        website: "",
        relatedLink: "",
        repo: "",
        dashboard: ""
    },

    // Project 08: Bangladesh Traffic Analytics
    {
        id: "bangladesh-traffic",
        number: "08",
        category: "Data Analytics",
        title: "Bangladesh Traffic Analytics",
        short: "Explore traffic patterns using a documented Bangladesh-focused dataset.",
        description: "A planned analytics case study to investigate traffic patterns with a transparent dataset, reproducible cleaning, and clear geographic and temporal limitations.",
        tools: [
            "Python",
            "Pandas",
            "SQL",
            "Power BI"
        ],
        status: "Planned case study · dataset pending",
        problem: "Transport stakeholders need reliable evidence to understand traffic patterns and compare locations or time periods.",
        questions: [
            "What temporal patterns are visible in the selected dataset?",
            "Which locations or road categories are represented?",
            "What data limitations affect interpretation?"
        ],
        workflow: [
            "Select and document a credible public dataset.",
            "Audit coverage, missing values, and geographic definitions.",
            "Perform exploratory analysis with Python and SQL.",
            "Build visual reporting and state limitations clearly."
        ],
        insights: [
            "Dataset coverage must be checked before making nationwide claims.",
            "Observed patterns do not establish causes without further evidence."
        ],
        chart: "sales",
        metrics: [
            ["Status", "Planned case study · dataset pending"],
            ["Repository", "Not supplied"],
            ["Live demo", "Not supplied"]
        ],
        dataset: "Dataset source, license, and coverage must be documented before publishing analytical findings.",
        website: "",
        relatedLink: "",
        repo: "",
        dashboard: ""
    },

    // Project 09: Stock Price Prediction Using LSTM
    {
        id: "stock-price-lstm",
        number: "09",
        category: "Data Analytics",
        title: "Stock Price Prediction Using LSTM",
        short: "An LSTM-based time-series prediction project.",
        description: "A machine-learning project exploring time-series forecasting using a Long Short-Term Memory neural network.",
        tools: [
            "Python",
            "LSTM",
            "Machine Learning",
            "Time Series"
        ],
        status: "Existing project · model evidence pending",
        problem: "Time-series data can be explored to understand sequential patterns and evaluate forecasting approaches.",
        questions: [
            "How should chronological data be split for evaluation?",
            "How does the model output compare with observed values?",
            "Which evaluation measures are appropriate?"
        ],
        workflow: [
            "Prepare and scale sequential time-series data.",
            "Create chronological training and test sets.",
            "Train an LSTM model and evaluate on held-out observations.",
            "Document limitations and avoid implying guaranteed future performance."
        ],
        insights: [
            "Chronological splitting helps reduce look-ahead leakage.",
            "Forecast errors and uncertainty should accompany visual comparisons."
        ],
        chart: "stock",
        metrics: [
            ["Status", "Existing project · model evidence pending"],
            ["Repository", "Not supplied"],
            ["Live demo", "Not supplied"]
        ],
        dataset: "Dataset source, license, and coverage must be documented before publishing analytical findings.",
        website: "",
        relatedLink: "",
        repo: "",
        dashboard: ""
    },

    // Project 10: Business Intelligence Dashboard
    {
        id: "bi-dashboard",
        number: "10",
        category: "Business Intelligence",
        title: "Business Intelligence Dashboard",
        short: "A dashboard concept for monitoring business KPIs and performance trends.",
        description: "A portfolio dashboard area demonstrating how KPI definitions, filters, and charts can support business reporting.",
        tools: [
            "Power BI",
            "Chart.js",
            "Excel",
            "SQL"
        ],
        status: "Demonstration dashboard · sample data clearly labelled",
        problem: "Decision-makers need a concise view of performance measures and trends.",
        questions: [
            "Which KPIs are relevant to the reporting question?",
            "How do trends change across selected periods?",
            "What context is needed to interpret each metric?"
        ],
        workflow: [
            "Define each KPI and its calculation.",
            "Prepare a documented dataset or clearly label demonstration data.",
            "Build interactive charts and filters.",
            "Validate totals and provide interpretation notes."
        ],
        insights: [
            "A dashboard is only useful when KPI definitions are explicit.",
            "Sample values must not be mistaken for client or business results."
        ],
        chart: "sales",
        metrics: [
            ["Status", "Demonstration dashboard · sample data clearly labelled"],
            ["Repository", "Not supplied"],
            ["Live demo", "Not supplied"]
        ],
        dataset: "Dataset source, license, and coverage must be documented before publishing analytical findings.",
        website: "",
        relatedLink: "",
        repo: "",
        dashboard: ""
    }

];
