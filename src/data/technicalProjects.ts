import type { Project } from "../types/project";

export const technicalProjects: Project[] = [
  {
    id: "resolv-global",
    title: "IT Specialist - Resolv Global",
    description:
      "Provided Level 2 IT support for internal users in a corporate environment. Managed networking components, user access, and system configurations with focus on security, reliability, and user experience.",
    techStack: ["Active Directory", "Windows Server", "macOS", "VPN (OpenVPN, WireGuard)", "Firewall (pfSense, Fortinet)", "VoIP (SIP)", "Network Monitoring", "Ticketing Systems"],
    company: "Resolv Global",
    position: "IT Specialist",
    startDate: "February 2025",
    endDate: "January 2026",
    responsibilities: [
      "Provided Level 2 IT support for 200+ internal users, resolving 95%+ of tickets within SLA timeframes",
      "Managed Active Directory user accounts, group policies, and access control for Windows and macOS environments",
      "Configured and maintained VPN infrastructure (OpenVPN, WireGuard) for secure remote access across distributed teams",
      "Administered firewall rules and network security policies using pfSense and Fortinet solutions",
      "Troubleshot VoIP/SIP connectivity issues, analyzed network logs, and optimized call quality metrics",
      "Supported internal web-based platforms (React applications) and assisted with frontend-related debugging",
      "Performed system deployments, OS imaging, and software distribution for Windows 10/11 and macOS environments",
      "Documented technical procedures, created knowledge base articles, and trained Level 1 support staff"
    ],
  },
  {
    id: "vpn-deployment",
    title: "Corporate VPN Deployment",
    description:
      "Designed and implemented secure remote access infrastructure using OpenVPN and WireGuard protocols. Configured authentication, encryption, and routing policies for 200+ remote users across multiple geographic locations.",
    techStack: ["OpenVPN", "WireGuard", "pfSense", "Linux Server", "SSL/TLS", "Network Routing", "IPSec"],
    company: "Resolv Global",
    position: "IT Specialist",
    startDate: "February 2025",
    endDate: "January 2026",
    responsibilities: [
      "Deployed and configured OpenVPN server on Linux infrastructure with certificate-based authentication",
      "Implemented WireGuard VPN solution for improved performance and modern encryption standards",
      "Configured pfSense firewall rules for VPN traffic, port forwarding, and network segmentation",
      "Set up automated certificate management and user provisioning workflows",
      "Monitored VPN performance metrics, connection logs, and bandwidth utilization",
      "Troubleshot connectivity issues, routing problems, and authentication failures",
      "Documented VPN setup procedures and created user guides for remote access configuration"
    ],
  },
  {
    id: "voip-support",
    title: "VoIP & Network Troubleshooting",
    description:
      "Diagnosed and resolved complex VoIP and SIP-related connectivity issues. Analyzed network traffic, SIP logs, and firewall configurations to ensure optimal call quality and service availability for business-critical communications.",
    techStack: ["SIP Protocol", "VoIP (Asterisk, FreePBX)", "Wireshark", "Network Analysis", "QoS Configuration", "Firewall Rules", "SIP Trunking"],
    company: "Resolv Global",
    position: "IT Specialist",
    startDate: "February 2025",
    endDate: "January 2026",
    responsibilities: [
      "Troubleshot VoIP call quality issues including audio dropouts, latency, and one-way audio problems",
      "Analyzed SIP packet captures using Wireshark to identify protocol-level issues and network problems",
      "Configured QoS (Quality of Service) policies on network switches and routers to prioritize voice traffic",
      "Managed SIP trunk configurations, codec selection, and bandwidth allocation for optimal call quality",
      "Resolved firewall and NAT traversal issues affecting SIP signaling and RTP media streams",
      "Monitored VoIP system performance metrics, call statistics, and service availability",
      "Collaborated with telecom providers to troubleshoot external connectivity and trunk-related issues",
      "Reduced VoIP-related support tickets by 40% through proactive monitoring and optimization"
    ],
  },
  {
    id: "system-optimization",
    title: "System & Infrastructure Optimization",
    description:
      "Optimized Windows and macOS deployment processes, system configurations, and infrastructure management. Improved deployment efficiency by 35% and reduced system-related downtime through proactive monitoring and automation.",
    techStack: ["Windows 10/11", "macOS (Monterey, Ventura)", "Active Directory", "Group Policy", "MDM Solutions", "PowerShell", "Bash Scripting", "System Imaging"],
    company: "Resolv Global",
    position: "IT Specialist",
    startDate: "February 2025",
    endDate: "January 2026",
    responsibilities: [
      "Automated Windows 10/11 deployment using imaging tools and unattended installation scripts",
      "Configured Group Policy Objects (GPOs) for security settings, software deployment, and user environment management",
      "Managed macOS devices using MDM solutions, enforcing security policies and application distribution",
      "Created PowerShell and Bash scripts for automated system configuration, software installation, and maintenance tasks",
      "Optimized system performance through registry tweaks, service management, and startup optimization",
      "Implemented patch management workflows for Windows and macOS security updates",
      "Reduced deployment time from 2 hours to 45 minutes per device through automation and process improvements",
      "Maintained system inventory, hardware tracking, and software license management databases"
    ],
  },
];
