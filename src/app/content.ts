export const rootMenuItems = [
  {
    label: "Fedora Linux (6.0.16-200.fc36.x86_64) 36 (Experiences)",
    slug: "experience",
  },
  {
    label: "Fedora Linux (6.0.15-200.fc36.x86_64) 36 (Projects)",
    slug: "projects",
  },
  {
    label: "Fedora Linux (6.0.12-200.fc36.x86_64) 36 (General Info)",
    slug: "general-details",
  },
  {
    label: "Windows Boot Manager (on /dev/sda1)",
  },
  {
    label: "UEFI Firmware Settings",
  },
] as const;

export const menuItems = [
  {
    slug: "experience",
    label: "Fedora Linux (6.18.5-200.fc43.x86_64) 43 (Experience)",
    title: "Experience",
    view: "bootlog",
    nanoTitle: "/etc/default/grub-experience",
    nanoLines: [
      "# Production engineering experience and operational scope",
      "GRUB_PROFILE_NAME='Pooja Gondi'",
      "GRUB_ROLE='Software Engineer | SRE + DevOps'",
      "GRUB_EXPERIENCE_YEARS='2-3 years'",
      "GRUB_CURRENT_FOCUS='Reliability automation observability'",
      "GRUB_PHONEPE='Built alert pipelines with Riemann Dancer Aggregators RabbitMQ'",
      "GRUB_PHONEPE_ALERTING='Integrated Slack alerts with direct Grafana context'",
      "GRUB_XCELERATOR='Built internal tools with Node.js Express PostgreSQL Next.js'",
      "GRUB_XCELERATOR_AUTOMATION='Improved workflows with n8n Nginx Apache'",
      "GRUB_QUALITY_MINDSET='Production reliability shaped by software quality experience'",
    ],
    bootLines: [
      "[ OK ] Started engineering profile loader.",
      "Starting experience service map...",
      "[ OK ] Loaded SRE and DevOps background.",
      "[ OK ] Initialized PhonePe monitoring pipeline.",
      "Starting alert routing service...",
      "[ OK ] Connected Riemann, Dancer, Aggregators, and RabbitMQ.",
      "[ OK ] Linked Slack alerting with Grafana context.",
      "Starting internal tooling service...",
      "[ OK ] Loaded Node.js, Express, PostgreSQL, and Next.js systems.",
      "[ OK ] Experience target reached.",
    ],
    body: [
      "I am a Software Engineer with 2-3 years of experience across SRE and DevOps, with a strong focus on reliability, automation, and production operations.",
      "At PhonePe, I built and improved monitoring and infrastructure workflows, including alert pipelines with Riemann, Dancer, Aggregators, and RabbitMQ. I also integrated Slack alerts with direct Grafana context so operational teams could move from detection to action faster.",
      "At XCELERATOR, I built internal tools with Node.js, Express, PostgreSQL, and Next.js, while also improving operational workflows with n8n automation and maintaining web infrastructure with Nginx and Apache.",
      "Earlier in my career, I worked in software quality across large-scale products, which sharpened how I think about failure modes, system behavior, and production reliability.",
    ],
  },
  {
    slug: "projects",
    label: "Fedora Linux (6.17.3-300.fc43.x86_64) 43 (Projects)",
    title: "Projects",
    view: "bootlog",
    nanoTitle: "/etc/default/grub-projects",
    nanoLines: [
      "# Key implementation work across reliability and automation",
      "GRUB_PROJECT_01='Config-Spectator for configuration drift detection remediation'",
      "GRUB_PROJECT_02='Nginx log parsing pipeline for bottleneck analysis'",
      "GRUB_PROJECT_03='Observability pipeline with Riemann Grafana and event routing'",
      "GRUB_PROJECT_04='Internal delivery tooling for repeatable operations'",
      "GRUB_PROJECT_INTENT='Reduce manual overhead improve consistency'",
      "GRUB_PROJECT_IMPACT='Faster response better operational clarity'",
    ],
    bootLines: [
      "Starting Config-Spectator service...",
      "[ OK ] Enabled configuration drift detection across distributed nodes.",
      "[ OK ] Drift remediation pipeline initialized for cluster consistency.",
      "Starting Nginx traffic analysis engine...",
      "[ OK ] Loaded bottleneck analysis and traffic anomaly review.",
      "Starting observability workflow...",
      "[ OK ] Event processing online with Riemann and RabbitMQ.",
      "[ OK ] Grafana dashboards linked for operational response.",
      "[ OK ] Project target reached.",
    ],
    body: [
      "Config-Spectator: I built Config-Spectator to detect and remediate configuration drift across distributed nodes and clusters, reducing the operational risk of manual drift correction and improving consistency across live environments.",
      "Nginx Log Parsing Pipeline: I engineered log parsing workflows to analyze traffic behavior and expose critical performance bottlenecks, helping teams identify pressure points earlier and respond with better operational context.",
      "Observability Pipeline: I built an end-to-end monitoring and alerting path with Riemann, Dancer, Aggregators, RabbitMQ, and Grafana, connecting system events to actionable dashboards and improving response speed during incidents.",
      "Internal Delivery Tooling: I developed internal web tools and workflow automations that improved repeatability in day-to-day operations and reduced manual coordination overhead.",
    ],
  },
  {
    slug: "general-details",
    label: "Fedora Linux (6.17.0-0.rc5.42.fc43.x86_64) 43 (More About)",
    title: "More About",
    view: "bootlog",
    nanoTitle: "/etc/default/grub-general",
    nanoLines: [
      "# General details",
    ],
    bootLines: [
      "Loading profile owner: Pooja Gondi...",
      "Starting education profile...",
      "[ OK ] Loaded BE Biotechnology from Ramaiah Institute of Technology.",
      "[ OK ] Loaded MERN Stack, SQL, and software development training.",
      "Starting technical skill index...",
      "[ OK ] Loaded Linux, Bash, Networking, Nginx, MariaDB, RabbitMQ.",
      "[ OK ] Loaded Node.js, Next.js, PostgreSQL, Docker, Ansible, CI/CD.",
      "Starting activities and interests service...",
      "[ OK ] Loaded TEDxMSRIT, Seva Sadan, and Citizens for Sustainability.",
      "[ OK ] Loaded Bharatanatyam, Carnatic vocals, and gaming.",
      "[ OK ] More about target reached.",
    ],
    body: [
      "Education: Bachelor of Engineering in Biotechnology from Ramaiah Institute of Technology, with a CGPA of 8.25.",
      "Technical Skills: Linux, Bash, Networking, Nginx, MariaDB Galera, RabbitMQ, Elasticsearch, Aerospike, Riemann, Grafana, Collectd, Node.js, Next.js, PostgreSQL, Docker, Git, CI/CD, Ansible, n8n, and Jira.",
      "Additional Training: MERN Stack, SQL, and software development fundamentals.",
      "Activities: TEDxMSRIT Design Lead, Seva Sadan, Citizens for Sustainability. Interests include Bharatanatyam, Carnatic vocals, and gaming.",
    ],
  },
  {
    slug: "more-system-info",
    label: "Fedora Linux (0-rescue-155b1c16a63d415aaf227ea700b22dcb) 43 (Contact Info)",
    title: "Contact Info",
    view: "bootlog",
    nanoTitle: "/etc/default/grub-system",
    nanoLines: [
      "# System overview and current operating profile",
      "GRUB_PROFILE_NAME='Pooja Gondi'",
      "GRUB_PROFILE_ROLE='Software Engineer | SRE + DevOps'",
      "GRUB_PROFILE_LOCATION='Bangalore India'",
      "GRUB_PROFILE_STATUS='Focused on reliability automation observability'",
      "GRUB_PROFILE_STACK='Linux Nginx Riemann Grafana Node.js PostgreSQL'",
    ],
    bootLines: [
      "Starting contact and profile service...",
      "[ OK ] Loaded Pooja Gondi profile.",
      "[ OK ] Loaded role: Software Engineer | SRE + DevOps.",
      "[ OK ] Location service online: Bangalore, India.",
      "Starting communication endpoints...",
      "[ OK ] Email endpoint online: poojagondi25@gmail.com.",
      "[ OK ] Phone endpoint online: +91 76194 56969.",
      "[ OK ] More system info target reached.",
    ],
    body: [
      "Software Engineer focused on reliability, automation, and production operations.",
    ],
  },
] as const;

export const menuHeader = "GRUB version 2.12";

export type MenuItem = (typeof menuItems)[number];
