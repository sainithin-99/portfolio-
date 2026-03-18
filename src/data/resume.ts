export const resumeData = {
  basics: {
    name: "Polamraju Sai Nithin",
    title: "Associate Analyst – Business Analytics",
    summary: "Associate Analyst – Business Analytics with experience in Power BI, NLP, and machine learning.",
    location: "Trivandrum, India",
    email: "polamraju.sainithin@gmail.com",
    phone: "+91 8179682092",
    links: [
      { name: "GitHub", url: "#" },
      { name: "LinkedIn", url: "https://www.linkedin.com/in/sai-nithin-polamraju/" }
    ]
  },
  experience: [
    {
      company: "Allianz",
      role: "Associate Analyst – Business Analytics",
      dates: "July 2024 – Present",
      location: "Trivandrum, India",
      bullets: [
        "Built an automated Audit Findings Monitoring Dashboard tracking 150+ open findings with daily data refresh, deadline based prioritization (3/5/15/30 days) and risk color indicators (red/yellow), enabling 30+ auditors to monitor issues through summary and detailed views, reducing manual Excel tracking by 50–70% and cutting review time from 30 minutes to 5 minutes.",
        "Built an end-to-end Power BI analytics system to monitor timesheet compliance, automatically detecting 40–60 auditors with missing entries and reducing manual follow-up work by 70%.",
        "Designed audit performance analytics models to analyze stage durations and deadline behavior across 25+ audits, enabling leadership to identify operational delays 30% faster.",
        "Developed data pipelines and reporting workflows to support analytics-driven decision making for internal audit operations."
      ]
    },
    {
      company: "Allianz",
      role: "Data Analyst Intern",
      dates: "Dec 2023 – Jul 2024",
      location: "Trivandrum, India",
      bullets: [
        "Developed a broker prioritization analytics platform using historical datasets, Power BI dashboards, and Excel modeling to support business decision making.",
        "Built an LLM-based resume screening system that automates candidate shortlisting using natural language processing and semantic similarity scoring."
      ]
    }
  ],
  achievements: [
    {
      item: "Reduced manual Excel tracking by 50-70% and cut review time from 30 minutes to 5 minutes",
      context: "Automated Audit Findings Monitoring Dashboard"
    },
    {
      item: "Reduced manual follow-up work by 70%",
      context: "Timesheet compliance Power BI analytics system"
    },
    {
      item: "Identified operational delays 30% faster",
      context: "Audit performance analytics models"
    },
    {
      item: "91% accuracy",
      context: "Politeness Transfer NLP Model"
    },
    {
      item: "97% classification accuracy",
      context: "Quora Duplicate Question Detection"
    }
  ],
  projects: [
    {
      title: "Politeness Transfer NLP Model",
      stack: ["Python", "NLP"],
      bullets: [
        "Designed a machine learning pipeline to convert impolite text into polite responses using NLP preprocessing, tagging, and generation modules.",
        "Implemented the system in Python achieving 91% accuracy on benchmark evaluation datasets."
      ],
      links: []
    },
    {
      title: "Quora Duplicate Question Detection",
      stack: ["NLP", "Machine Learning"],
      bullets: [
        "Built an NLP classification model to detect duplicate questions using text similarity features and machine learning algorithms.",
        "Achieved 97% classification accuracy using engineered features and supervised learning models."
      ],
      links: []
    }
  ],
  skills: [
    {
      group: "Languages",
      items: ["Python", "SQL", "C++", "C"]
    },
    {
      group: "Machine Learning",
      items: ["NLP", "Retrieval Augmented Generation (RAG)", "Vector Databases", "MLflow"]
    },
    {
      group: "Frameworks",
      items: ["LangChain", "LangGraph", "FastAPI", "Streamlit", "Docker"]
    },
    {
      group: "Data Tools",
      items: ["Power BI", "DAX", "MySQL", "Excel"]
    },
    {
      group: "Developer Tools",
      items: ["Git", "GitHub", "Linux", "Jupyter"]
    }
  ],
  education: [
    {
      institution: "Amrita School of Engineering",
      location: "Chennai, India",
      degree: "B.Tech in Computer Science and Engineering",
      dates: "2020 – 2024",
      details: "CGPA: 7.72"
    }
  ],
  certifications: [
    { name: "Google Cloud Certification", url: "#" } // Replace "#" with your actual PDF link
  ],
  awards: [
    { name: "Best Performer OSKAR Recognition Award", url: "#" } // Replace "#" with your actual link
  ],
  extra: []
};
