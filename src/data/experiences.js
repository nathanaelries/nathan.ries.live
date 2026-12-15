export const experiences = [
  {
    title: "Senior Systems Administrator",
    company: "Venio Systems, Inc.",
    location: "Tullahoma, TN (Remote)",
    period: "2023 to Present",
    summary:
      "Build, deploy, and harden Windows and Linux infrastructure for VenioOne across development, validation, and production.",
    highlights: [
      "Manage the Azure Windows VM lifecycle, from standard images and provisioning to domain integration, patching, and retirement.",
      "Coordinate Windows Server patching with AWS Systems Manager, including staged rollout, restart planning, and post-update checks of IIS, services, and pending reboots.",
      "Build repeatable installation and configuration procedures for Windows Server, IIS, and SQL Server. Document validation, rollback, and recovery steps.",
      "Designed and shipped a custom NSRL database upgrade tool and a PowerShell automation suite covering AD/vault mapping, staged credential rotation, and auditing.",
      "Migrated a proprietary identity tool to open-source PWM running in Docker on existing Linux infrastructure. Retired the legacy server, cut recurring spend, established a repeatable proprietary-to-self-hosted pattern.",
      "Led a 53-action privileged-access offboarding across 7 systems (AWS IAM, EC2, VPN, vault, AD, SSL/DNS).",
      "Drove STIG/SCAP hardening (FIPS, TLS 1.3, SQL TDE) in an FBI-hosted environment with reusable documentation supporting SOC 2 readiness.",
      "Authored SAML/SSO specifications making the platform provider-agnostic; specified a 3-server reference architecture for new cloud clients."
    ]
  },
  {
    title: "Senior Application Support Engineer",
    company: "Legility / Consilio, LLC (acquired)",
    location: "Nashville, TN",
    period: "Nov 2019 to 2023",
    summary:
      "Administered Linux and PostgreSQL infrastructure powering global eDiscovery and legal-services workloads.",
    highlights: [
      "Administered and troubleshot in-house Linux and PostgreSQL eDiscovery applications; implemented automated installation and patch procedures, standardizing deployments across the environment.",
      "Automated and adapted SQL operations for the local environment, supported large-scale eDiscovery hosting platforms, and produced clear technical guidance ensuring standardized, repeatable installs."
    ]
  },
  {
    title: "Application Support Manager",
    company: "Page One",
    period: "2019",
    summary:
      "Led an eDiscovery tool-dev team (SQL, C#, PowerShell, Tableau); built metrics/reporting tooling; recruited talent.",
    highlights: []
  },
  {
    title: "eDiscovery Service Manager",
    company: "Yerra Solutions",
    period: "2018 to 2019",
    summary:
      "Led an eDiscovery team; drove workflow, quality, and process improvements; advised attorneys on collections.",
    highlights: []
  },
  {
    title: "eDiscovery Coordinator",
    company: "Deloitte Transactions & Business Analytics LLP",
    period: "2013 to 2018",
    summary:
      "Delivered projects on Relativity, NUIX, and eCapture: processing, hosting, productions, and QC at scale.",
    highlights: []
  },
  {
    title: "Lead Desktop Support Technician",
    company: "Trevecca Nazarene University",
    period: "2009 to 2013",
    summary:
      "Built a Linux network-image deployment system; administered a Debian server; SSL/PKI generation and OS hardening.",
    highlights: []
  }
];
