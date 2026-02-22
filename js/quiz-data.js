/* ISF Quiz Data — Normalized */
const QUIZ_DATA = [
  {
    "id": 1,
    "category": "Cloud & Virtualization",
    "difficulty": "easy",
    "question": "Which software or hardware program allows multiple independent operating systems to run on a single physical system?",
    "hint": "It is a key component of virtualization technology.",
    "explanation": "A hypervisor enables virtualization by managing the physical hardware resources among different virtual machines. Choosing the right hypervisor impacts performance and security isolation between guest operating systems.",
    "type": "single",
    "options": [
      "Hypervisor",
      "Kernel",
      "Registry",
      "Shell"
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 2,
    "category": "Cloud & Virtualization",
    "difficulty": "easy",
    "question": "What is the primary difference between a Type 1 and Type 2 hypervisor?",
    "hint": "Think about whether the hypervisor needs a 'middleman' operating system.",
    "explanation": "Type 1 hypervisors, also known as bare metal, offer better performance and security for server environments because they interact directly with hardware. Type 2 hypervisors are better suited for testing and individual development environments.",
    "type": "single",
    "options": [
      "Type 1 runs directly on hardware; Type 2 runs on a host operating system.",
      "Type 1 is only for Linux; Type 2 is only for Windows.",
      "Type 1 is software-based; Type 2 is hardware-based.",
      "Type 1 requires more RAM than Type 2."
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 3,
    "category": "Cloud & Virtualization",
    "difficulty": "easy",
    "question": "Which technology consists of just the application and its dependencies, using an engine for operating system emulation?",
    "hint": "Docker is a popular open platform for this technology.",
    "explanation": "Containers are more lightweight than virtual machines because they share the underlying OS kernel. This allows developers to deploy applications more quickly and consistently across different environments.",
    "type": "single",
    "options": [
      "Virtual Machine",
      "Container",
      "Thin Client",
      "VDI"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 4,
    "category": "Cloud & Virtualization",
    "difficulty": "easy",
    "question": "Which cloud deployment models are based on who has access to the infrastructure? (Select all that apply)",
    "hint": "There are four primary classifications based on deployment.",
    "explanation": "Understanding deployment models helps organizations balance cost, control, and security. Private clouds offer maximum control but at a higher maintenance cost, while public clouds offer scalability.",
    "type": "multi",
    "options": [
      "Public Cloud",
      "Private Cloud",
      "Hyper Cloud",
      "Hybrid Cloud"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "selectCount": 3,
    "acceptedAnswers": []
  },
  {
    "id": 5,
    "category": "Cloud & Virtualization",
    "difficulty": "easy",
    "question": "Review the responsibility matrix below. In an Infrastructure as a Service (IaaS) model, which entity is responsible for managing the Operating System?\n\n| Responsibility | On-Premise | IaaS | PaaS | SaaS |\n| :--- | :--- | :--- | :--- | :--- |\n| Data | Client | Client | Client | Client |\n| Operating System | Client | Client | CSP | CSP |\n| Physical Infra | Client | CSP | CSP | CSP |",
    "hint": "Look at the IaaS column in the table for Operating System.",
    "explanation": "In IaaS, the client retains control over the operating system, which means they are also responsible for patching it. Misunderstanding this shared responsibility model is a frequent cause of cloud security breaches.",
    "type": "single",
    "options": [
      "Cloud Service Provider (CSP)",
      "Client",
      "Shared between both",
      "Third-party auditor"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 6,
    "category": "Cloud & Virtualization",
    "difficulty": "easy",
    "question": "Which computing model distributes processing between the end device and the cloud data center for time-sensitive applications?",
    "hint": "This involves an IoT gateway or node within the local area network.",
    "explanation": "Fog computing reduces latency by processing data closer to the source rather than sending everything to a central cloud. This is critical for systems where milliseconds matter, such as autonomous vehicles.",
    "type": "single",
    "options": [
      "Edge Computing",
      "Fog Computing",
      "Grid Computing",
      "Mainframe Computing"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 7,
    "category": "Cloud & Virtualization",
    "difficulty": "easy",
    "question": "Which cloud security threat occurs when cloud resources are set up incorrectly, making them vulnerable to attacks?",
    "hint": "It relates to the initial setup of the resource.",
    "explanation": "Misconfiguration is a leading cause of data leaks in the cloud. Automated scanning and strict policy enforcement are necessary to ensure that security settings remain consistent with organizational requirements.",
    "type": "single",
    "options": [
      "Cloud Misconfiguration",
      "Insider Threat",
      "Limited Visibility",
      "Data Sovereignty"
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 8,
    "category": "Cloud & Virtualization",
    "difficulty": "easy",
    "question": "What is the term for having many virtual machine instances that are not properly managed or monitored?",
    "hint": "It often happens because creating cloud instances is very easy.",
    "explanation": "VM sprawl consumes resources unnecessarily and increases the attack surface of an organization. Implementing logging and auditing policies helps identify and decommission outdated or unused instances.",
    "type": "single",
    "options": [
      "VM Hoarding",
      "VM Sprawl",
      "VM Ghosting",
      "VM Fragmentation"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 9,
    "category": "Cloud & Virtualization",
    "difficulty": "easy",
    "question": "How does a Virtual Private Cloud (VPC) enhance cloud security?",
    "hint": "It focuses on network-level isolation.",
    "explanation": "VPCs allow organizations to build a secure network perimeter within a public cloud environment. This isolation ensures that sensitive workloads are not directly exposed to public internet traffic.",
    "type": "single",
    "options": [
      "By providing a private subnet logically isolated from the internet.",
      "By automatically encrypting all files at rest.",
      "By replacing the need for passwords.",
      "By physically moving hardware to the client's office."
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 10,
    "category": "Cloud & Virtualization",
    "difficulty": "easy",
    "question": "What is the term for a software or hardware program that enables virtualization by allowing multiple independent operating systems to run on one physical system?",
    "hint": "It is the foundational component of virtual machines.",
    "explanation": "The hypervisor is the core engine that abstracts hardware from software. Choosing a robust hypervisor is the first step in building a secure, scalable virtualized infrastructure.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "hypervisor",
      "Hypervisor",
      "HYPERVISOR"
    ]
  },
  {
    "id": 11,
    "category": "Cryptography & Data Security",
    "difficulty": "easy",
    "question": "Which state of data refers to data that is currently in storage on a hard disk or server and is not being accessed?",
    "hint": "No user or process is currently requesting or amending it.",
    "explanation": "Data at rest is vulnerable to physical theft or unauthorized access to storage volumes. Encryption is the primary defense used to ensure that even if the storage is compromised, the data remains unreadable.",
    "type": "single",
    "options": [
      "Data in Transit",
      "Data at Rest",
      "Data in Process",
      "Data in Motion"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 12,
    "category": "Cryptography & Data Security",
    "difficulty": "easy",
    "question": "Which encryption algorithm uses a single pre-shared key to both encrypt and decrypt data?",
    "hint": "It is also known as private key encryption.",
    "explanation": "Symmetric algorithms like AES are extremely fast and efficient for bulk data encryption. However, they require a secure method for sharing the secret key between the sender and receiver.",
    "type": "single",
    "options": [
      "Symmetric Encryption",
      "Asymmetric Encryption",
      "Hashing",
      "Digital Signature"
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 13,
    "category": "Cryptography & Data Security",
    "difficulty": "easy",
    "question": "Which process converts an input string into a fixed-length value to ensure data integrity?",
    "hint": "It produces a 'message digest'.",
    "explanation": "Hashing provides integrity by generating a fixed message digest, while encryption provides confidentiality by scrambling data. Together, they support the CIA triad by ensuring data is both secret and unaltered.",
    "type": "single",
    "options": [
      "Encryption",
      "Hashing",
      "Normalization",
      "Obfuscation"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 14,
    "category": "Cryptography & Data Security",
    "difficulty": "easy",
    "question": "What is the benefit of using 'Stored Procedures' in a database application?",
    "hint": "These are groups of SQL statements stored in the database.",
    "explanation": "Stored procedures improve performance and security by limiting how users interact with the database. They can help prevent SQL injection attacks by standardizing how parameters are accepted.",
    "type": "single",
    "options": [
      "It prevents all users from seeing the data.",
      "It reduces network traffic and provides faster results by using precompiled statements.",
      "It encrypts the entire database automatically.",
      "It replaces the need for a database administrator."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 15,
    "category": "Cryptography & Data Security",
    "difficulty": "easy",
    "question": "Examine the following table regarding data states. Which state describes data during initial input, modification, or output?\n\n| State | Description |\n| :--- | :--- |\n| Data at Rest | In storage (hard disk, cloud) |\n| Data in Transit | Being transmitted across networks |\n| Data in Process | During input, modification, or output |",
    "hint": "The data is currently being used or modified.",
    "explanation": "Data in process is often unencrypted in memory while the CPU works with it. Securing the processing environment is just as important as securing storage to prevent 'memory scraping' attacks.",
    "type": "single",
    "options": [
      "Data at Rest",
      "Data in Transit",
      "Data in Process",
      "Data in Storage"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 16,
    "category": "Cryptography & Data Security",
    "difficulty": "easy",
    "question": "What is the primary goal of the 'Normalization' technique in database security?",
    "hint": "It converts input strings to their simplest known form.",
    "explanation": "Normalization helps maintain a 'single version of truth' in a database and identifies malicious inputs. This reduces data redundancy and prevents errors during data updates.",
    "type": "single",
    "options": [
      "To encrypt sensitive rows.",
      "To organize data, maintain integrity, and ensure unique binary representations.",
      "To delete old data automatically.",
      "To allow everyone to access the database."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 17,
    "category": "Cryptography & Data Security",
    "difficulty": "easy",
    "question": "Which asymmetric encryption algorithm is commonly used for securing information?",
    "hint": "It uses two different keys: one public and one private.",
    "explanation": "Asymmetric encryption (like RSA) solves the key distribution problem of symmetric encryption. It is fundamental to modern security infrastructures like SSL/TLS used for web browsing.",
    "type": "single",
    "options": [
      "AES",
      "DES",
      "RSA",
      "MD5"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 18,
    "category": "Cryptography & Data Security",
    "difficulty": "easy",
    "question": "Which technique helps prove that a piece of software is authentic and has not changed since it was signed?",
    "hint": "It involves a digital signature validation.",
    "explanation": "Code signing ensures that users are installing software from a trusted source. This protects against supply chain attacks where a legitimate installer is replaced with a malicious version.",
    "type": "single",
    "options": [
      "Code Signing",
      "Code Camouflage",
      "Obfuscation",
      "Sandboxing"
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 19,
    "category": "Cryptography & Data Security",
    "difficulty": "easy",
    "question": "What is a 'Checksum' primarily used for?",
    "hint": "It involves summing the values of information pieces.",
    "explanation": "A checksum is a simple hash function used to detect errors during data transmission. Comparing the calculated sum at both ends ensures the data arrived exactly as it was sent.",
    "type": "single",
    "options": [
      "To verify data integrity before and after transfer.",
      "To encrypt emails.",
      "To speed up internet connections.",
      "To hide the user's IP address."
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 20,
    "category": "Cryptography & Data Security",
    "difficulty": "easy",
    "question": "What technique is used to organize data in a database to ensure integrity and identify malicious input by converting strings to their simplest form?",
    "hint": "It is a standard database design process used to maintain data integrity.",
    "explanation": "Normalization ensures that data is stored logically and uniquely. In a security context, it helps prevent input-based attacks by forcing data into a predictable, valid format.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "normalization",
      "Normalization",
      "NORMALIZATION"
    ]
  },
  {
    "id": 21,
    "category": "Security Assessment",
    "difficulty": "easy",
    "question": "Which type of scanner probe hosts for open ports and looks for known weaknesses without attempting to exploit them?",
    "hint": "It produces a prioritized list to address risks.",
    "explanation": "Vulnerability scanners automate the auditing process by identifying missing patches and misconfigurations. This allows security teams to focus their limited time on the most critical weaknesses first.",
    "type": "single",
    "options": [
      "Intrusive Scanner",
      "Vulnerability Scanner",
      "Packet Sniffer",
      "Protocol Analyzer"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 22,
    "category": "Security Assessment",
    "difficulty": "easy",
    "question": "What is the term for a situation where a scanner mistakenly identifies a vulnerability where none actually exists?",
    "hint": "The scanner reports a problem, but it is a 'false alarm'.",
    "explanation": "False positives can overwhelm security teams with irrelevant alerts, leading to 'alert fatigue'. Fine-tuning scanning tools and using credentialed scans can help reduce these inaccuracies.",
    "type": "single",
    "options": [
      "False Negative",
      "False Positive",
      "True Positive",
      "True Negative"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 23,
    "category": "Security Assessment",
    "difficulty": "easy",
    "question": "Which utility would a technician use to trace the route a packet takes to a destination and identify where it is getting hung up?",
    "hint": "It records each 'hop' along the network path.",
    "explanation": "Tracert (or traceroute) is essential for diagnosing network path issues and identifying where traffic is being blocked. It helps determine if a delay is within the local network or at an external ISP.",
    "type": "single",
    "options": [
      "ping",
      "tracert",
      "nslookup",
      "netstat"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 24,
    "category": "Security Assessment",
    "difficulty": "easy",
    "question": "Which type of vulnerability scan provides the scanner with authorized usernames and passwords to harvest more accurate information?",
    "hint": "Authorized access is given to the system.",
    "explanation": "Credentialed scans can look deep into the OS and installed applications to find vulnerabilities that an external scan would miss. They also result in fewer false positives and negatives.",
    "type": "single",
    "options": [
      "Non-credentialed Scan",
      "Credentialed Scan",
      "Passive Scan",
      "Stealth Scan"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 25,
    "category": "Security Assessment",
    "difficulty": "easy",
    "question": "Analyze the table of command-line tools below. Which tool is used specifically for security auditing to identify network hosts, detect operating systems, and identify services?\n\n| Tool | Primary Purpose |\n| :--- | :--- |\n| ipconfig | Displays TCP/IP settings and MAC info |\n| ping | Tests network connectivity via ICMP |\n| netstat | Displays ports the computer is listening on |\n| nmap | Locates hosts and detects operating systems |",
    "hint": "It is a popular tool for network mapping.",
    "explanation": "Nmap is a powerful diagnostic and auditing tool that can map out an entire network. Knowing what hosts and services are active is the first step in defending a network perimeter.",
    "type": "single",
    "options": [
      "ipconfig",
      "ping",
      "netstat",
      "nmap"
    ],
    "correct": [
      3
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 26,
    "category": "Security Operations",
    "difficulty": "easy",
    "question": "What is the primary function of a SIEM system?",
    "hint": "It focuses on Security Information and Event Management.",
    "explanation": "SIEM systems help manage the overwhelming volume of log data generated by an enterprise. By correlating events from different systems, they can detect complex threats that individual logs might miss.",
    "type": "single",
    "options": [
      "To aggregate log data from multiple sources and identify deviations from the norm.",
      "To replace the physical firewall with a software version.",
      "To provide free internet access to all employees.",
      "To encrypt all hard drives in the organization."
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 27,
    "category": "Security Operations",
    "difficulty": "easy",
    "question": "Which tool allows an organization to respond to low-level security events without human intervention through automation?",
    "hint": "It stands for Security Orchestration, Automation and Response.",
    "explanation": "SOAR takes SIEM a step further by executing automated playbooks to remediate threats. This significantly reduces response times for common, low-risk incidents, freeing analysts for more complex tasks.",
    "type": "single",
    "options": [
      "SIEM",
      "SOAR",
      "IDS",
      "VPC"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 28,
    "category": "Security Assessment",
    "difficulty": "easy",
    "question": "Which diagnostic utility would you use to see all the active TCP connections and ports your computer is currently listening on?",
    "hint": "The name relates to 'network statistics'.",
    "explanation": "Netstat is a critical tool for identifying unauthorized connections or malware 'beaconing' to a command-and-control server. It provides immediate visibility into the network activity of a local host.",
    "type": "single",
    "options": [
      "arp",
      "nslookup",
      "netstat",
      "ipconfig"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 29,
    "category": "Security Assessment",
    "difficulty": "easy",
    "question": "In the context of network testing, what is 'Passive Reconnaissance'?",
    "hint": "It does not require active engagement with the targeted system.",
    "explanation": "Passive reconnaissance allows a tester to gather intelligence without alerting the target. Information from social media or public registries often reveals technical details that can be exploited later.",
    "type": "single",
    "options": [
      "Directly scanning the target's ports.",
      "Learning about the network indirectly through public information and OSINT.",
      "Crashing a server to see how it restarts.",
      "Physically breaking into the server room."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 30,
    "category": "Security Assessment",
    "difficulty": "easy",
    "question": "Which command-line utility is used for security auditing, network mapping, and identifying operating systems on a network?",
    "hint": "It is a commonly used low-level scanner available in console and GUI versions.",
    "explanation": "Nmap is the industry standard for discovering what is running on a network. Regular scanning with nmap helps administrators maintain an accurate inventory of active assets and open services.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "nmap",
      "Nmap",
      "NMAP"
    ]
  },
  {
    "id": 31,
    "category": "Threat Intelligence",
    "difficulty": "easy",
    "question": "Which threat intelligence group is one of the largest commercial teams in the world and maintains rules for Snort, ClamAV, and SpamCop?",
    "hint": "It is a research group under Cisco.",
    "explanation": "Cisco Talos provides real-time threat intelligence and maintains security rules for tools like SpamCop and Snort. Leveraging large-scale research groups allows smaller organizations to benefit from world-class expertise.",
    "type": "single",
    "options": [
      "Cisco Talos",
      "FireEye Mandiant",
      "MITRE",
      "NIST"
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 32,
    "category": "Threat Intelligence",
    "difficulty": "easy",
    "question": "What is the purpose of the MITRE Common Vulnerabilities and Exposures (CVE) database?",
    "hint": "It serves as a standardized catalog of threats.",
    "explanation": "The CVE database provides a universal identifier for vulnerabilities, allowing different security tools and researchers to speak the same language. This standardization is vital for accurate threat sharing and patching.",
    "type": "single",
    "options": [
      "To sell antivirus software.",
      "To provide a dictionary of common names for known cybersecurity vulnerabilities.",
      "To track the social media accounts of hackers.",
      "To provide a list of the fastest internet service providers."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 33,
    "category": "Threat Intelligence",
    "difficulty": "easy",
    "question": "Which free service from the DHS enables the real-time exchange of cyber threat indicators between the public and private sectors?",
    "hint": "It stands for Automated Indicator Sharing.",
    "explanation": "AIS facilitates rapid community-wide defense by sharing indicators like malicious IP addresses immediately. This collective defense strategy significantly reduces response time for the entire security community.",
    "type": "single",
    "options": [
      "CVE",
      "AIS",
      "Talos",
      "STIX"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 34,
    "category": "Threat Intelligence",
    "difficulty": "easy",
    "question": "What is the purpose of a 'Honeypot' in a network?",
    "hint": "It is a simulated network or server designed to be a target.",
    "explanation": "Honeypots provide a safe environment to observe attacker behavior without risking production data. The intelligence gathered can be used to strengthen the real network's defenses against current tactics.",
    "type": "single",
    "options": [
      "To store backup data safely.",
      "To attract and trap attackers to gather intelligence on their methods.",
      "To speed up database queries.",
      "To provide a secure portal for remote workers."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 35,
    "category": "Threat Intelligence",
    "difficulty": "easy",
    "question": "Review the threat intelligence standards below. Which one is the specification for the application layer protocol used to communicate CTI over HTTPS?\n\n| Standard | Description |\n| :--- | :--- |\n| STIX | Specifications for exchanging threat info |\n| TAXII | Protocol for communicating threat info over HTTPS |\n| CybOX | Standardized schemas for network operations |",
    "hint": "It is designed specifically to support STIX communications.",
    "explanation": "TAXII automates the sharing of threat intelligence, ensuring that security systems receive updates in a machine-readable format. This removes the manual delay in updating defenses when new threats are discovered.",
    "type": "single",
    "options": [
      "STIX",
      "TAXII",
      "CybOX",
      "MISP"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 36,
    "category": "Threat Intelligence",
    "difficulty": "easy",
    "question": "Which framework is a global knowledge base of threat actor behavior based on real-world observations?",
    "hint": "It maps steps in an attack to a matrix of tactics and techniques.",
    "explanation": "The ATT&CK framework focuses on how attackers act (Tactics and Techniques) rather than just what tools they use. This helps defenders build more resilient detection strategies based on behavioral patterns.",
    "type": "single",
    "options": [
      "MITRE ATT&CK",
      "Diamond Model",
      "Cyber Kill Chain",
      "NIST 800-61"
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 37,
    "category": "Threat Intelligence",
    "difficulty": "easy",
    "question": "What is the main goal of the Malware Information Sharing Platform (MISP)?",
    "hint": "It is an open-source platform supported by the European Union.",
    "explanation": "MISP allows organizations to collaborate by sharing the 'traces' left by malware. This crowd-sourced intelligence helps the global security community identify and block new threats faster than acting alone.",
    "type": "single",
    "options": [
      "To help users download free software.",
      "To share indicators of compromise (IOC) for newly discovered threats.",
      "To provide a social network for IT managers.",
      "To track the physical location of servers."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 38,
    "category": "Security Assessment",
    "difficulty": "easy",
    "question": "Which penetration testing type emulates a malicious attack by an insider who has full knowledge of how the system works?",
    "hint": "It is the most time-consuming and expensive type of test.",
    "explanation": "White box testing provides the most thorough assessment by allowing the tester to see source code and network diagrams. It is used to find deep-seated vulnerabilities that surface-level scans would never reveal.",
    "type": "single",
    "options": [
      "Black Box Testing",
      "Gray Box Testing",
      "White Box Testing",
      "Red Team Testing"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 39,
    "category": "Security Assessment",
    "difficulty": "easy",
    "question": "What does a packet analyzer (sniffer) do?",
    "hint": "Wireshark is a common example of this tool.",
    "explanation": "Sniffers are essential for troubleshooting network problems and detecting intrusions by 'eavesdropping' on traffic. They must be protected because an attacker with a sniffer can capture sensitive data like passwords.",
    "type": "single",
    "options": [
      "It speeds up the network connection.",
      "It intercepts and logs network traffic for analysis.",
      "It deletes duplicate files on the server.",
      "It acts as a physical lock for the server room."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 40,
    "category": "Threat Intelligence",
    "difficulty": "easy",
    "question": "What is the United States government-sponsored catalog of known security threats and unique identifiers for vulnerabilities called?",
    "hint": "It acts as a dictionary of common names for cybersecurity vulnerabilities.",
    "explanation": "The CVE database is the standard for identifying vulnerabilities. Using CVE IDs ensures that researchers, vendors, and users are all referencing the same specific security flaw during the remediation process.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "CVE",
      "cve",
      "Common Vulnerabilities and Exposures"
    ]
  },
  {
    "id": 41,
    "category": "Digital Forensics",
    "difficulty": "easy",
    "question": "What is the recovery and investigation of information found on digital devices related to criminal activity called?",
    "hint": "It involves preserving indicators of compromise for support in prosecution.",
    "explanation": "Digital forensics is a specialized field focused on maintaining the integrity of digital evidence. Proper forensic techniques are required to ensure that evidence is admissible in a court of law.",
    "type": "single",
    "options": [
      "Incident Response",
      "Digital Forensics",
      "Threat Intelligence",
      "Network Auditing"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 42,
    "category": "Digital Forensics",
    "difficulty": "easy",
    "question": "In the NIST four-phase forensic process, which phase involves drawing conclusions from the data and documenting people, places, and times?",
    "hint": "It comes after the examination phase.",
    "explanation": "The analysis phase is where the 'story' of the incident is reconstructed. Analysts correlate data from multiple sources to determine the who, what, and why of a security breach.",
    "type": "single",
    "options": [
      "Collection",
      "Examination",
      "Analysis",
      "Reporting"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 43,
    "category": "Digital Forensics",
    "difficulty": "easy",
    "question": "Which type of evidence is in its original state and hasn't been altered, such as the actual storage device used by the accused?",
    "hint": "It is considered the most reliable form of evidence.",
    "explanation": "Best evidence is the gold standard in legal proceedings. Protecting original storage media from any changes is the most critical task during the initial stages of a forensic investigation.",
    "type": "single",
    "options": [
      "Best Evidence",
      "Corroborating Evidence",
      "Indirect Evidence",
      "Circumstantial Evidence"
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 44,
    "category": "Digital Forensics",
    "difficulty": "easy",
    "question": "What is the purpose of a 'Chain of Custody' in digital forensics?",
    "hint": "It involves detailed records of who touched the evidence and when.",
    "explanation": "A rigorous chain of custody prevents evidence from being dismissed in court. It proves that the data presented during a trial is exactly what was collected at the scene.",
    "type": "single",
    "options": [
      "To list the tools used by the investigator.",
      "To document the chronological history of evidence handling and prevent claims of alteration.",
      "To describe the encryption algorithm used on the data.",
      "To identify the name of the forensic software."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 45,
    "category": "Digital Forensics",
    "difficulty": "easy",
    "question": "Refer to the Order of Volatility (RFC 3227) table below. Which source of evidence is the most volatile and should be collected first?\n\n| Volatility Rank | Evidence Source |\n| :--- | :--- |\n| 1 (Most Volatile) | RAM / Memory Registers |\n| 2 | Fixed Disks |\n| 3 (Least Volatile) | Archival Media / Backups |",
    "hint": "This data is lost as soon as the power is turned off.",
    "explanation": "RAM contains temporary information that disappears when power is lost. Because critical evidence like running processes and active connections resides there, it must be captured before other forensic steps are taken.",
    "type": "single",
    "options": [
      "RAM",
      "Fixed Disks",
      "Archival Media",
      "Remote Logs"
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 46,
    "category": "Incident Response",
    "difficulty": "easy",
    "question": "Which step of the Cyber Kill Chain involves pairing remote malware with a backdoor to create a payload?",
    "hint": "It is the second step in the seven-step model.",
    "explanation": "Weaponization is the preparation phase where an attacker creates the 'bullet' for the attack. Detecting and analyzing weaponized files can help security teams create signatures to block similar attacks in the future.",
    "type": "single",
    "options": [
      "Reconnaissance",
      "Weaponization",
      "Delivery",
      "Exploitation"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 47,
    "category": "Incident Response",
    "difficulty": "easy",
    "question": "The Diamond Model of Intrusion Analysis consists of four core features. Which feature represents the tool or technique used by the attacker?",
    "hint": "It relates to the 'how' of the attack.",
    "explanation": "The Capability feature describes the malware or exploit used in the event. Mapping capabilities allows analysts to identify patterns and attribute different incidents to the same threat actor group.",
    "type": "single",
    "options": [
      "Adversary",
      "Capability",
      "Infrastructure",
      "Victim"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 48,
    "category": "Incident Response",
    "difficulty": "easy",
    "question": "Which phase of the NIST Incident Response Life Cycle involves identifying, analyzing, and validating an incident?",
    "hint": "It is the second major phase in the cycle.",
    "explanation": "Quick detection and accurate analysis are vital for minimizing the 'dwell time' of an attacker. Validating that an incident is real prevents the team from wasting resources on false alarms.",
    "type": "single",
    "options": [
      "Preparation",
      "Detection and Analysis",
      "Containment, Eradication, and Recovery",
      "Post-Incident Activity"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 49,
    "category": "Incident Response",
    "difficulty": "easy",
    "question": "What is a 'Jump Kit' in the context of Incident Response?",
    "hint": "It helps in establishing a swift response.",
    "explanation": "A jump kit ensures that responders have everything they need—laptops, forensic software, cables, and storage—available the moment an incident is declared. Preparation is the key to reducing the overall impact of a breach.",
    "type": "single",
    "options": [
      "A set of exercises for the security team.",
      "A portable box with hardware and software tools ready for immediate use in an investigation.",
      "A software update that fixes all bugs.",
      "A physical barrier to prevent people from entering the data center."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 50,
    "category": "Digital Forensics",
    "difficulty": "easy",
    "question": "What is the process of documenting the collection, handling, and secure storage of evidence to prove it has not been altered?",
    "hint": "It involves a rigorous log of everyone who had access to the evidence.",
    "explanation": "Maintaining a chain of custody is non-negotiable for legal admissibility. The 'Post-Incident Activity' phase, which reviews such documentation, is the most critical for long-term organizational maturity.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "chain of custody",
      "Chain of Custody",
      "CHAIN OF CUSTODY"
    ]
  },
  {
    "id": 51,
    "category": "Cloud & Virtualization",
    "difficulty": "medium",
    "question": "A senior security architect is designing a high-security private cloud. Which virtualization method should be utilized to ensure the guest operating system runs directly on the hardware platform, minimizing the software overhead and reducing the attack surface?",
    "hint": "Recall the architecture where the hypervisor manages guest OSs without a middle-layer host OS.",
    "explanation": "Type 1 hypervisors run directly on physical hardware, providing enhanced performance and a smaller attack surface compared to Type 2 hypervisors. This direct control is critical for enterprise environments where isolation and high-privilege management are required to prevent host compromise. From a strategic perspective, selecting Type 1 virtualization allows for better resource allocation and limits the vulnerabilities inherited from a general-purpose host operating system. Organizations rely on this architecture to build robust, scalable cloud infrastructures while maintaining strict security boundaries.",
    "type": "single",
    "options": [
      "Hosted Virtualization (Type 2)",
      "Hardware Virtualization (Type 1)",
      "Operating System-level Virtualization",
      "Application-level Sandboxing"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 52,
    "category": "Cloud & Virtualization",
    "difficulty": "medium",
    "question": "When evaluating the efficiency of deployment pipelines, how does a container differ fundamentally from a traditional Virtual Machine (VM) in its architectural reliance on the operating system?",
    "hint": "Consider what is excluded from a container to make it more lightweight than a full VM.",
    "explanation": "Containers achieve high efficiency by packaging only the application and its specific dependencies, sharing the host OS kernel instead of virtualizing a full guest operating system. While this provides rapid scaling and portability, it necessitates a shift in risk management because a compromise of the container engine can impact the underlying host OS. Strategically, containers enable microservices architectures but require specialized security tools like Kubernetes for orchestration and monitoring. Organizations must balance the agility of containers against the more robust isolation provided by traditional virtual machines.",
    "type": "single",
    "options": [
      "Containers include a full guest operating system and kernel for maximum isolation.",
      "Containers utilize an engine for OS emulation and consist only of the application and its dependencies.",
      "Containers are strictly hardware-dependent and cannot be moved between different OS kernels.",
      "Containers require a Type 1 hypervisor to manage internal registry functions."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 53,
    "category": "Cloud & Virtualization",
    "difficulty": "medium",
    "question": "Analyze the following table regarding the Shared Responsibility Model. Which row accurately identifies the security responsibility for the 'Application' layer in the specified cloud model?\n\n| Cloud Model | Responsibility for Data | Responsibility for Application |\n| :--- | :--- | :--- |\n| IaaS | Client | Client |\n| PaaS | CSP | Shared |\n| SaaS | Client | Client |\n| On-premise | CSP | Client |",
    "hint": "In IaaS, the provider manages the hardware, but everything from the OS up belongs to the user.",
    "explanation": "In Infrastructure as a Service (IaaS), the client retains full responsibility for the application layer, including patching and configuration. In contrast, for Software as a Service (SaaS), the Cloud Service Provider (CSP) is responsible for the application, while the client focuses on data and identity management. Misaligned expectations regarding these boundaries can lead to critical security gaps and unpatched vulnerabilities. Clearly defining these roles within a service level agreement is essential for organizational risk management and maintaining a defensible security posture.",
    "type": "single",
    "options": [
      "IaaS",
      "PaaS",
      "SaaS",
      "On-premise"
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 54,
    "category": "Cloud & Virtualization",
    "difficulty": "medium",
    "question": "In the context of the Shared Responsibility Model for Software as a Service (SaaS), which element remains the exclusive and sole responsibility of the client regardless of the provider's security controls?",
    "hint": "The provider handles the functional stack, but the content and its classification belong to the owner.",
    "explanation": "Regardless of the cloud delivery model, the client always retains the ultimate responsibility for their own data. While the SaaS provider manages the underlying application and infrastructure, the client must ensure that data is classified, encrypted, and accessed only by authorized users. This strategic distinction highlights that cloud migration does not equal risk transfer for data integrity and confidentiality. Organizations must implement robust data governance policies to protect sensitive information within third-party managed platforms.",
    "type": "single",
    "options": [
      "Physical Infrastructure",
      "Operating System Hardening",
      "Client Data",
      "Network Protocol Security"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 55,
    "category": "Cloud & Virtualization",
    "difficulty": "medium",
    "question": "What is the primary risk to organizational defense-in-depth strategies posed by 'VM Sprawl' in a high-density cloud environment?",
    "hint": "Think about the security consequences of creating systems without a lifecycle management plan.",
    "explanation": "VM Sprawl occurs when virtual instances are created easily but are not properly decommissioned, leading to a large number of unpatched and unmonitored systems. These 'forgotten' instances often lack modern security controls and provide attackers with persistent entry points into the internal network. Strategically, this consumes organizational resources while significantly increasing the attack surface. Implementing strict logging, auditing, and lifecycle management policies is necessary to maintain visibility and control over the cloud environment.",
    "type": "single",
    "options": [
      "It increases the physical footprint of servers in the on-premise data center.",
      "Unmonitored and unmanaged instances become outdated, providing easy targets for exploitation.",
      "It automatically disables Type 1 hypervisor isolation features for all running instances.",
      "It forces the CSP to provide free administrative access to all public IP addresses."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 56,
    "category": "Cloud & Virtualization",
    "difficulty": "medium",
    "question": "A manufacturer is implementing IoT sensors on a factory floor to reduce latency for real-time adjustments. If the data is processed on the sensor itself rather than a gateway, which architecture is being utilized?",
    "hint": "Focus on the processing happening directly on the device versus a local node.",
    "explanation": "Edge computing processes data directly on the device or sensor, which is critical for time-sensitive applications where even milliseconds of latency are unacceptable. Fog computing, by contrast, utilizes intermediate nodes or gateways within the local area network to handle processing. These decentralized models reduce the burden on central cloud data centers but require unique security strategies to protect data at the network's periphery. From a strategic standpoint, edge computing enhances operational resilience by allowing devices to function independently of a constant cloud connection.",
    "type": "single",
    "options": [
      "Fog Computing",
      "Edge Computing",
      "Community Cloud",
      "Thin Client VDI"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 57,
    "category": "Cloud & Virtualization",
    "difficulty": "medium",
    "question": "Which cloud deployment model is designed as a collaborative effort where multiple organizations with similar regulatory or industry-specific needs share the same platform?",
    "hint": "This model is common in sectors like healthcare or energy where shared standards are required.",
    "explanation": "A community cloud is a collaborative platform shared by multiple organizations to meet common functional or regulatory requirements, such as HIPAA for healthcare. This model allows for shared infrastructure costs while providing specialized security configurations tailored to industry-specific threat landscapes. It bridges the gap between the cost-efficiency of a public cloud and the high level of control found in a private cloud. Strategically, community clouds foster information sharing and standardized compliance among industry peers.",
    "type": "single",
    "options": [
      "Public Cloud",
      "Private Cloud",
      "Community Cloud",
      "Hybrid Cloud"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 58,
    "category": "Cloud & Virtualization",
    "difficulty": "medium",
    "question": "Select 2 correct options: What are the primary organizational benefits of implementing microsegmentation (hypersegregation) within a cloud infrastructure?",
    "hint": "Think about software-defined networking and the ability to isolate workloads at a fine level.",
    "explanation": "Microsegmentation uses software-defined networking to create highly isolated network segments, allowing for granular security controls at the workload level. This approach is a cornerstone of the Zero Trust model, as it significantly restricts the lateral movement of an attacker who has breached the perimeter. By decoupling security from physical hardware, organizations can deploy complex network architectures more flexibly and cost-effectively. Strategically, microsegmentation ensures that a compromise in one functional area does not lead to a total environment breach.",
    "type": "multi",
    "options": [
      "It eliminates the need for any identity and access management (IAM) services.",
      "It provides granular control of security for specific traffic and workflows.",
      "It leverages virtual network topologies to create isolated segments without additional hardware costs.",
      "It automatically encrypts data in process across all CPU registers."
    ],
    "correct": [
      1,
      2
    ],
    "selectCount": 2,
    "acceptedAnswers": []
  },
  {
    "id": 59,
    "category": "Cloud & Virtualization",
    "difficulty": "medium",
    "question": "Why are insecure Application Programming Interfaces (APIs) categorized as a top threat to cloud computing security?",
    "hint": "Consider the primary method through which customers and external tools interact with cloud services.",
    "explanation": "APIs and User Interfaces (UIs) are the most exposed points of a cloud service, making them high-value targets for threat actors seeking to exploit misconfigurations or improper authentication. A single vulnerable API can grant an attacker unauthorized access to manage or exfiltrate massive amounts of organizational data. For security architects, auditing and securing these interfaces is a top priority to protect the management plane of the cloud. Strategically, robust API security is fundamental to maintaining the integrity of automated cloud operations.",
    "type": "single",
    "options": [
      "They are the most exposed points to the internet and serve as primary gateways for interaction.",
      "They bypass the physical infrastructure layer, making them invisible to the CSP.",
      "They automatically grant administrative privileges to any user with a public IP address.",
      "They force the organization to use symmetric encryption for all data in process."
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 60,
    "category": "Cloud & Virtualization",
    "difficulty": "medium",
    "question": "An organization utilizes a model where they access a third-party's application over the internet on a subscription basis. The provider manages the underlying infrastructure and software. Which model is this?",
    "hint": "The user is only responsible for their data and some identity management settings.",
    "explanation": "Software as a Service (SaaS) allows organizations to utilize fully functional applications without the burden of managing servers, operating systems, or code. While this model increases operational speed, it requires high trust in the provider's security practices and data handling procedures. Security teams must focus on securing the identities that access these platforms and the data stored within them. Strategically, SaaS allows organizations to focus on their core mission rather than software maintenance, provided that vendor risk is managed.",
    "type": "single",
    "options": [
      "IaaS",
      "PaaS",
      "SaaS",
      "Community Cloud"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 61,
    "category": "Cloud & Virtualization",
    "difficulty": "medium",
    "question": "Which preventative measure is specifically recommended to protect virtual machines from external threats by limiting network reachability to only necessary paths?",
    "hint": "Consider the principle of least privilege applied to network architecture.",
    "explanation": "Planning subnet placement ensures that virtual machines are only accessible through authorized network paths, effectively reducing the exposure of sensitive internal systems. This is a foundational application of network segmentation to prevent external actors from reaching high-value targets. By isolating management interfaces and production databases in private subnets, organizations build a more resilient infrastructure. Strategically, this reduces the impact of an initial perimeter breach by containing the threat within a limited network segment.",
    "type": "single",
    "options": [
      "Disable the use of Type 1 hypervisors across all production hosts.",
      "Carefully plan subnet placement for each instance based on required access.",
      "Enable all ports to ensure management traffic is never blocked.",
      "Use symmetric AES keys for all default administrative passwords."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 62,
    "category": "Cryptography & Data Security",
    "difficulty": "medium",
    "question": "In secure application coding, what is the term for the process of converting an input string to its simplest known form to ensure all strings have unique binary representations?",
    "hint": "This technique helps maintain data integrity and prevents injection attacks by standardizing input.",
    "explanation": "Normalization in coding ensures data integrity by standardizing input strings, which prevents attackers from using alternate character encodings to bypass security filters. By converting data to its simplest canonical form, the application can accurately validate inputs against security rules to prevent SQL injection or XSS. Strategically, robust normalization is a critical component of a secure software development life cycle (SDLC). Organizations that prioritize these coding techniques reduce the long-term cost of remediating application-level vulnerabilities.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "Normalization",
      "normalization"
    ]
  },
  {
    "id": 63,
    "category": "Security Assessment",
    "difficulty": "medium",
    "question": "When conducting a vulnerability assessment, what is the primary risk associated with choosing an intrusive scan over a non-intrusive scan?",
    "hint": "Consider the potential impact on system availability and stability.",
    "explanation": "Intrusive scans actively attempt to trigger or exploit vulnerabilities to confirm their presence, which can lead to system instability or a denial of service (DoS). While these scans provide a realistic view of an attacker's potential impact, they must be used with caution in production environments. Non-intrusive scans are safer as they only identify the presence of a vulnerability without active exploitation. Strategically, choosing the right scan type involves balancing the need for technical accuracy with the requirement for continuous business operations.",
    "type": "single",
    "options": [
      "Intrusive scans are unable to identify open ports on a network.",
      "Intrusive scans attempt to exploit vulnerabilities and may cause system crashes.",
      "Intrusive scans only provide an outsider's perspective of the target.",
      "Intrusive scans require a physical connection to the motherboard's bus lines."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 64,
    "category": "Security Assessment",
    "difficulty": "medium",
    "question": "What is the primary psychometric and technical advantage of a credentialed scan compared to a non-credentialed scan?",
    "hint": "Think about the level of access the scanner has to internal system files and registries.",
    "explanation": "Credentialed scans use authorized account access to inspect a system from the inside, allowing for the detection of missing patches and insecure local configurations that are invisible over the network. This internal visibility results in much higher reporting accuracy, reducing the time security teams spend investigating 'ghost' vulnerabilities. Non-credentialed scans only see what is exposed externally, providing a more limited view. Strategically, high-accuracy scanning is essential for prioritizing remediation efforts and meeting strict compliance auditing requirements.",
    "type": "single",
    "options": [
      "It provides a more accurate view of an attacker with zero prior knowledge.",
      "It results in significantly fewer false positives and false negatives.",
      "It does not require any network connectivity to the target host.",
      "It identifies the physical location of the attacker's command server."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 65,
    "category": "Security Assessment",
    "difficulty": "medium",
    "question": "How is a 'false negative' characterized within the context of network security testing, and why is it strategically dangerous?",
    "hint": "Think about what happens when a real risk is missed by a diagnostic tool.",
    "explanation": "A false negative occurs when a security tool fails to detect a real vulnerability, leading to a false sense of security while the organization remains exposed. This is strategically dangerous because it leaves critical gaps in the defense that an adversary could exploit. Factors like outdated scanner signatures or limited network visibility contribute to this risk. Reducing false negatives through diverse testing methods is a primary goal for any mature vulnerability management program.",
    "type": "single",
    "options": [
      "A vulnerability is identified that does not actually exist, causing wasted time.",
      "An existing vulnerability is not identified by the scanner, leaving a hidden risk.",
      "A legitimate user is blocked by the firewall based on an incorrect signature.",
      "The scanner successfully patches a system without human intervention."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 66,
    "category": "Security Assessment",
    "difficulty": "medium",
    "question": "Review the following table mapping command-line utilities to their diagnostic functions. Which utility corresponds to Utility Z?\n\n| Utility | Diagnostic Function |\n| :--- | :--- |\n| Utility X | Traces the route a packet takes to a destination and records hops. |\n| Utility Y | Queries a DNS server to troubleshoot the DNS database. |\n| Utility Z | Displays all ports that a computer is listening on and active connections. |\n\n",
    "hint": "This tool is essential for viewing current network statistics and active socket connections.",
    "explanation": "The 'netstat' command is used to identify active network connections and listening ports on a host, which is critical for detecting unauthorized services or command-and-control beacons. Understanding how to interpret its output allows an analyst to quickly identify abnormal communication patterns during an investigation. Using basic utilities like netstat provides a low-overhead way to perform initial triage on a suspected compromised host. Strategically, these tools are indispensable for maintaining situational awareness at the endpoint level.",
    "type": "single",
    "options": [
      "ipconfig",
      "tracert",
      "netstat",
      "nslookup"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 67,
    "category": "Security Assessment",
    "difficulty": "medium",
    "question": "Which tool is considered the industry standard for network mapping, reconnaissance, and remote operating system identification?",
    "hint": "This tool is used to discover hosts and services to create a comprehensive map of the network.",
    "explanation": "Nmap is a versatile security auditing tool used for host discovery, port scanning, and OS fingerprinting. By mapping the network, an analyst can identify 'rogue' devices or misconfigured services that increase the organizational attack surface. Its ability to perform stealthy scans also helps in testing the effectiveness of Intrusion Detection Systems (IDS). Strategically, regular Nmap scans help an organization maintain an accurate asset inventory and identify changes in the network landscape.",
    "type": "single",
    "options": [
      "Wireshark",
      "Nmap",
      "L0phtCrack",
      "ipconfig"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 68,
    "category": "Security Operations",
    "difficulty": "medium",
    "question": "Select 3 correct options: What are the primary goals of implementing a Security Information and Event Management (SIEM) system?",
    "hint": "Think about log aggregation, situational awareness, and regulatory requirements.",
    "explanation": "SIEM systems aggregate and correlate logs from across the enterprise to provide a centralized view of security events, which is essential for detecting multi-stage attacks. Beyond detection, they are vital for providing the documentation needed to meet compliance and legal reporting requirements. A SIEM helps analysts cut through the 'noise' of millions of daily events to find truly significant security incidents. Strategically, the SIEM serves as the primary intelligence platform for a modern Security Operations Center (SOC).",
    "type": "multi",
    "options": [
      "Identify internal and external threats",
      "Monitor activity and resource usage",
      "Conduct compliance reporting for audits",
      "Automatically replace all physical firewalls with cloud-based instances"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "selectCount": 3,
    "acceptedAnswers": []
  },
  {
    "id": 69,
    "category": "Security Operations",
    "difficulty": "medium",
    "question": "In terms of incident handling speed, what is the primary differentiator between Security Orchestration, Automation and Response (SOAR) and a traditional SIEM?",
    "hint": "Focus on the 'Automation' component of the SOAR acronym.",
    "explanation": "SOAR tools augment SIEM capabilities by automating the response to routine, low-level security events, such as blocking a known malicious IP at the firewall. This automation reduces the 'Mean Time to Respond' (MTTR) and allows human analysts to focus on more complex, high-priority investigations. By integrating SOAR, an organization can ensure consistent and rapid handling of threats across disparate security tools. Strategically, SOAR is critical for scaling security operations without a linear increase in headcount.",
    "type": "single",
    "options": [
      "SOAR only collects logs while SIEM performs the actual response.",
      "SOAR allows for response to low-level events without human intervention through automation.",
      "SIEM is designed for cloud environments, whereas SOAR is for physical hardware only.",
      "There is no technical difference between the two systems."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 70,
    "category": "Threat Intelligence",
    "difficulty": "medium",
    "question": "What is the name of the application layer protocol specification designed to support the communication of Cyber Threat Intelligence (CTI) over HTTPS?",
    "hint": "This transport mechanism is commonly paired with the STIX standard.",
    "explanation": "TAXII (Trusted Automated Exchange of Intelligence Information) provides a standardized protocol for exchanging threat intelligence in a machine-readable format. This enables organizations to automatically share indicators of compromise and mitigation techniques between their security platforms. Automated sharing through TAXII is vital for a collective defense against rapidly evolving global threats. Strategically, it ensures that security systems are updated in near real-time as new threat data becomes available.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "TAXII",
      "taxii",
      "Trusted Automated Exchange of Intelligence Information"
    ]
  },
  {
    "id": 71,
    "category": "Security Assessment",
    "difficulty": "medium",
    "question": "An analyst is using 'nslookup' and 'ping' to gather information about a target's DNS records and server availability. This is an example of which activity?",
    "hint": "The analyst is directly interacting with the target's network services.",
    "explanation": "Active reconnaissance involves direct interaction with the target network to gather intelligence, which is useful for identifying open ports and services but is also detectable by the target. Passive reconnaissance, by contrast, relies on external sources like social media or public registries to gather data without touching the target. Understanding this distinction is key for both red teams simulating attacks and blue teams monitoring for early-stage activity. Strategically, detecting active reconnaissance can provide the earliest warning of a planned intrusion.",
    "type": "single",
    "options": [
      "Passive Reconnaissance",
      "Active Reconnaissance",
      "Digital Forensics",
      "Exfiltration"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 72,
    "category": "Security Assessment",
    "difficulty": "medium",
    "question": "Which framework is used by security professionals to provide information about vulnerabilities and assist in the development of IDS signatures by simulating exploits?",
    "hint": "This tool is widely used for developing and executing exploit code against a target.",
    "explanation": "Metasploit is a powerful exploitation framework that allows security researchers to verify the presence of vulnerabilities by simulating real-world attacks. By testing exploits, organizations can determine if their current security controls are effective and develop better detection signatures for their IDS. It is a critical tool for ethical hacking and penetration testing. Strategically, using Metasploit helps defenders stay ahead of attackers by understanding exactly how vulnerabilities are exploited in practice.",
    "type": "single",
    "options": [
      "Wireshark",
      "Metasploit",
      "Zenmap",
      "Netcat"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 73,
    "category": "Security Assessment",
    "difficulty": "medium",
    "question": "What is the primary operational risk of utilizing a packet analyzer like Wireshark on an internal production network?",
    "hint": "Think about the implications of 'sniffing' and logging raw network traffic.",
    "explanation": "While packet analyzers are essential for troubleshooting and detecting intrusions, they can also capture sensitive information like cleartext credentials if the traffic is not encrypted. This creates a secondary risk where the logs themselves become a target for attackers. Access to these tools and their resulting data must be strictly controlled to prevent misuse. Strategically, organizations must ensure that packet capture is performed only when necessary and that the data is handled with high confidentiality.",
    "type": "single",
    "options": [
      "It may inadvertently expose sensitive unencrypted data like passwords to anyone with access to the logs.",
      "It automatically encrypts all traffic, making it impossible for the firewall to inspect packets.",
      "It crashes the target system by flooding the motherboard's bus lines with ICMP requests.",
      "It prevents the SIEM from collecting logs from any adjacent network segment."
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 74,
    "category": "Security Assessment",
    "difficulty": "medium",
    "question": "In a formal penetration test, what occurs during 'Phase 3: Attack'?",
    "hint": "This is the active phase where the tester attempts to penetrate and maintain a presence in the system.",
    "explanation": "During the attack phase, the penetration tester uses discovered vulnerabilities to bypass security controls, gain a foothold, and move laterally to reach high-value targets. This phase demonstrates the real-world consequences of an exploit by showing how an attacker can achieve their objectives. Actions like persistence and privilege escalation are key parts of this simulation. Strategically, this phase helps the organization understand the limits of their internal defenses beyond the perimeter.",
    "type": "single",
    "options": [
      "Setting the rules of engagement and defining boundaries with the White Team.",
      "Conducting passive foot-printing via public social media sources.",
      "Gaining access, escalating privileges, and moving laterally through the network.",
      "Delivering final documentation and remediation suggestions to management."
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 75,
    "category": "Security Assessment",
    "difficulty": "medium",
    "question": "Which team in a cybersecurity exercise acts as a neutral referee, overseeing the goals and rules of engagement while ensuring compliance?",
    "hint": "This team is less technical but possesses high knowledge of governance and exercise management.",
    "explanation": "The White Team is responsible for the overall management of a penetration testing exercise, ensuring that both the red and blue teams follow the established rules. They act as referees and evaluate the exercise based on organizational governance and strategic goals. This oversight ensures the exercise provides maximum educational value without causing unintended disruption to production systems. Strategically, the White Team is essential for translating technical exercise results into business-level risk assessments.",
    "type": "single",
    "options": [
      "Red Team",
      "Blue Team",
      "White Team",
      "Purple Team"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 76,
    "category": "Digital Forensics",
    "difficulty": "medium",
    "question": "What are the four phases of the digital forensic process as defined in NIST Special Publication 800-86?",
    "hint": "Consider the journey from the initial device seizure to the final legal presentation.",
    "explanation": "The NIST four-phase forensic process provides a standardized framework that ensures digital evidence is handled in a repeatable and legally defensible manner. Following these steps is critical because any procedural error can lead to evidence being ruled inadmissible in court. From the initial collection to the final report, each phase must be meticulously documented to maintain the integrity of the findings. Strategically, this structured approach is the foundation of digital forensics as a scientific and legal discipline.",
    "type": "single",
    "options": [
      "Preparation, Detection, Analysis, Recovery",
      "Collection, Examination, Analysis, Reporting",
      "Identification, Containment, Eradication, Follow-up",
      "Reconnaissance, Weaponization, Delivery, Exploitation"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 77,
    "category": "Digital Forensics",
    "difficulty": "medium",
    "question": "During the 'Collection' phase of digital forensics, why is particular care emphasized for the acquisition and handling of data?",
    "hint": "Think about the risks of changing metadata or timestamps when first touching a device.",
    "explanation": "The collection phase is critical because digital evidence, such as volatile memory or file timestamps, can be permanently lost or altered through improper handling. If the integrity of the evidence is compromised at the start, the entire investigation and potential prosecution are jeopardized. This phase requires specialized tools like write-blockers and adherence to strict evidence-handling procedures. Strategically, successful attack attribution depends entirely on the quality and integrity of the data captured during collection.",
    "type": "single",
    "options": [
      "This is the phase where alternative explanations for the crime are offered to the media.",
      "Digital evidence is fragile and can be easily altered or lost if not handled correctly.",
      "This is the only phase where the analyst is allowed to use automated decryption tools.",
      "The analyst must identify the specific motivation of the threat actor at this stage."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 78,
    "category": "Digital Forensics",
    "difficulty": "medium",
    "question": "Which technical activity occurs during the 'Examination' phase of the NIST digital forensics process?",
    "hint": "This step prepares the collected data for the actual analysis by making it readable.",
    "explanation": "During the examination phase, forensic analysts work to make the collected data usable by removing noise, decrypting files, and recovering deleted information. This technical preparation is necessary before any meaningful analysis or correlation can occur. Identifying relevant evidence within terabytes of raw data is a time-consuming task requiring expert knowledge. Strategically, this phase transforms raw digital data into actionable information that can be used to reconstruct a security event.",
    "type": "single",
    "options": [
      "Drawing final conclusions about the identity of the perpetrator.",
      "Assessing and extracting relevant information, which may involve decryption or decompression.",
      "Presenting the final findings to organizational management and legal authorities.",
      "Defining the initial mission and budget for the CSIRT response."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 79,
    "category": "Digital Forensics",
    "difficulty": "medium",
    "question": "How does 'Best Evidence' differ from 'Corroborating Evidence' in a legal proceeding, and what is its strategic impact?",
    "hint": "Consider the Principle of Best Evidence which requires the original source for legal admissibility.",
    "explanation": "Best evidence is the gold standard in legal proceedings, consisting of original hardware or unaltered file archives that can be proven to be in their primary state. Corroborating evidence supports the findings from the best evidence, such as a log file that places a user at a terminal when a specific file was modified. Strategically, 'Best Evidence' is required for legal admissibility under the 'Principal of Best Evidence,' ensuring the findings are beyond reproach. Maintaining this distinction is essential for analysts who may need to provide testimony for successful attribution.",
    "type": "single",
    "options": [
      "Best evidence is indirect, whereas corroborating evidence is always provided by eyewitnesses.",
      "Best evidence is in its original, unaltered state, while corroborating evidence supports an assertion from the best evidence.",
      "Best evidence only applies to internal policy violations, while corroborating evidence is for criminal court.",
      "There is no functional difference between the two types of evidence in modern law."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 80,
    "category": "Digital Forensics",
    "difficulty": "medium",
    "question": "What is the primary objective of maintaining a rigorous 'Chain of Custody' throughout a forensic investigation?",
    "hint": "This involves a detailed record of every individual who had contact with the evidence.",
    "explanation": "The chain of custody is a chronological record that documents every person who handled, controlled, and transferred the evidence. Without it, a defense attorney can successfully argue that the evidence was tampered with, leading to its dismissal in court. It is the most critical document for ensuring the legal integrity and defensibility of an investigation. Strategically, the chain of custody proves that the investigative results are reliable and haven't been compromised.",
    "type": "single",
    "options": [
      "To limit physical access to evidence to speed up the reporting phase.",
      "To prove that evidence was not altered or fabricated after it was collected.",
      "To identify which network protocols were bypassed during the initial reconnaissance.",
      "To ensure that the investigation is conducted without the involvement of the legal department."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 81,
    "category": "Digital Forensics",
    "difficulty": "medium",
    "question": "Evaluate the following table regarding the Order of Volatility (RFC 3227). Which level of volatility corresponds to the data source that must be collected FIRST?\n\n| Volatility Level | Data Source |\n| :--- | :--- |\n| Level 1 (Highest) | Utility X |\n| Level 2 (Moderate) | Utility Y |\n| Level 3 (Lowest) | Utility Z |\n",
    "hint": "Data in Level 1 is lost immediately if the device is powered down.",
    "explanation": "The Order of Volatility (RFC 3227) dictates that analysts should collect data starting with the most ephemeral sources, such as RAM and CPU registers. This volatile data often contains encryption keys, running processes, and temporary files that are never saved to disk. If the system is rebooted or shut down, this evidence is lost forever. Strategically, prioritizing volatile memory capture can mean the difference between identifying an active attacker's tools and having no leads at all. Responders must be trained to capture this data before taking any other action.",
    "type": "single",
    "options": [
      "Level 3 (Fixed Disks)",
      "Level 2 (Archived Backups)",
      "Level 1 (Contents of RAM)",
      "Level 1 (Physical Interconnections)"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 82,
    "category": "Digital Forensics",
    "difficulty": "medium",
    "question": "Why must forensic analysts perform investigations on bit-level copies of evidence rather than the original media?",
    "hint": "Consider the impact of simply opening a file on a drive's metadata and legal integrity.",
    "explanation": "Opening a file on original media can change its access timestamps, which is considered an alteration of the evidence. By working exclusively on bit-level copies, analysts can perform aggressive testing and analysis without the risk of damaging the primary source. The original remains safely archived, acting as the 'Best Evidence' if the integrity of the copy is ever challenged. Strategically, this practice is a fundamental safeguard in maintaining a legally defensible and scientifically accurate forensic process.",
    "type": "single",
    "options": [
      "Bit-level copies automatically decrypt all files found on the drive.",
      "To prevent the accidental alteration of the original data and its associated timestamps.",
      "Bit-level copies are smaller in size and easier to transmit over the internet.",
      "The original media is usually destroyed by the forensic acquisition software."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 83,
    "category": "Digital Forensics",
    "difficulty": "medium",
    "question": "What is the strategic organizational impact of successful 'Threat Attribution' during a post-incident investigation?",
    "hint": "Attribution refers to identifying the actor and motivation behind an intrusion.",
    "explanation": "Attribution helps an organization understand the capabilities and motivations of its adversaries, allowing for a more tailored and effective long-term security posture. Identifying a nation-state actor leads to different defensive priorities than identifying an opportunistic criminal. While difficult and often based on indirect evidence, principled attribution is essential for legal prosecution and diplomatic responses. Strategically, knowing the 'who' helps an organization anticipate the 'how' for future attacks.",
    "type": "single",
    "options": [
      "It automatically recovers all stolen intellectual property from the attacker's server.",
      "It determines the individual or nation responsible, informing long-term defense strategies.",
      "It eliminates the need for any future incident response plans or security training.",
      "It identifies systemic misconfigurations that allowed the initial breach to occur."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 84,
    "category": "Digital Forensics",
    "difficulty": "medium",
    "question": "Which forensic technique is used to produce a unique, fixed-length binary representation of a file to ensure it hasn't been tampered with?",
    "hint": "This process provides a 'digital fingerprint' for a piece of data.",
    "explanation": "Hashing is the primary method for verifying the integrity of digital evidence by producing a unique value for a given input. By comparing the hash of the original media with that of the forensic copy, analysts can prove that the data has not changed by even a single bit. This mathematical verification is essential for evidence to be accepted in court. Strategically, hashing secures the entire chain of custody and provides a standard for verifying data throughout the forensic lifecycle.",
    "type": "single",
    "options": [
      "Normalization",
      "Hashing (e.g., MD5 or SHA-256)",
      "Decompression",
      "Camouflage"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 85,
    "category": "Digital Forensics",
    "difficulty": "medium",
    "question": "In the case of an internal threat, which set of logs is most effective for correlating a user's identity with a specific device used during an incident?",
    "hint": "Think about logs that link identity to IP addresses and IP addresses to hardware.",
    "explanation": "AAA logs provide a record of which user account accessed the network, while DHCP logs link that user's assigned IP address to a specific hardware MAC address. Correlating these data points allows an analyst to pinpoint the exact device and individual involved in an internal security event. This level of detail is critical for internal investigations and successful attribution. Strategically, robust identity and asset management are prerequisites for an effective forensic capability.",
    "type": "single",
    "options": [
      "Public-facing web server logs and social media metadata.",
      "AAA (Authentication, Authorization, and Accounting) and DHCP logs.",
      "Public relations press releases and employee awards lists.",
      "Symmetric encryption keys found in the physical interconnection map."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 86,
    "category": "Threat Intelligence",
    "difficulty": "medium",
    "question": "How does the MITRE ATT&CK Framework enhance the ability of an organization to perform attack attribution?",
    "hint": "Think about how modeling the 'behavior' of an attacker helps identify their signature.",
    "explanation": "The ATT&CK Framework allows analysts to model threat actor behavior by categorizing the steps taken during an attack. By identifying a specific pattern of TTPs, an analyst can compare an incident to the known signatures of specific threat groups. This behavioral mapping is often a more reliable method of attribution than IP addresses, which can be spoofed. Strategically, using this framework helps organizations prioritize defenses against the specific actors most likely to target their industry.",
    "type": "single",
    "options": [
      "It provides a database of the home addresses and phone numbers of known hackers.",
      "It maps observed attacker behavior to a global knowledge base of Tactics, Techniques, and Procedures (TTP).",
      "It automatically encrypts all organizational files to prevent them from being read by adversaries.",
      "It serves as the primary international court for the prosecution of cybercriminals."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 87,
    "category": "Digital Forensics",
    "difficulty": "medium",
    "question": "Which of the following describes 'Indirect Evidence' in the context of a cybersecurity forensic investigation?",
    "hint": "This is also known as circumstantial evidence.",
    "explanation": "Indirect or circumstantial evidence does not prove a fact directly but allows investigators to draw logical conclusions when combined with other data. For example, evidence that an employee recently searched for how to bypass a specific firewall can support a hypothesis of their involvement in a breach. While it may seem 'weaker' than direct evidence, a strong collection of indirect facts is often sufficient for attribution. Strategically, in many cyber investigations where there are no physical witnesses, indirect evidence is all that is available.",
    "type": "single",
    "options": [
      "Evidence that was indisputably in the possession of the accused at the time of seizure.",
      "Evidence that, in combination with other facts, establishes a hypothesis.",
      "Direct eyewitness testimony from a person who observed the criminal activity.",
      "The original bit-level copy of a hard drive that has been hashed."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 88,
    "category": "Digital Forensics",
    "difficulty": "medium",
    "question": "Which regulatory framework in the US requires forensic investigations to certify the exact number of individuals affected by a data breach involving patient information?",
    "hint": "This regulation focus on health information privacy and security.",
    "explanation": "Compliance with HIPAA requires that organizations determine the exact scope of a data breach involving patient records to meet mandatory notification requirements. Forensics is used to certify the number of affected individuals, which determines whether the media and regulators must be notified. Failure to accurately determine this scope can lead to severe legal and financial penalties. Strategically, forensic capability is as much about legal compliance as it is about technical security.",
    "type": "single",
    "options": [
      "MITRE ATT&CK",
      "HIPAA",
      "RFC 3227",
      "NIST 800-86"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 89,
    "category": "Incident Response",
    "difficulty": "medium",
    "question": "According to the Cyber Kill Chain model, what is the primary strategic benefit of stopping an attack in the 'Reconnaissance' or 'Weaponization' phases?",
    "hint": "Think about the relationship between the progression of the chain and the risk to the organization.",
    "explanation": "The Cyber Kill Chain stresses that security is a race against time; early detection prevents the adversary from establishing a foothold or gathering internal data. By disrupting the attack at the reconnaissance stage, the defender prevents any actual compromise of organizational assets. This early intervention also keeps the attacker in the dark regarding the network's defenses. Strategically, 'breaking the chain' early is the most cost-effective way to mitigate risk and protect intellectual property.",
    "type": "single",
    "options": [
      "It allows the attacker to learn more about the internal network structure for future research.",
      "It minimizes organizational damage and prevents the attacker from learning about the network.",
      "It ensures the attacker successfully installs a backdoor for later monitoring.",
      "It forces the attacker to use more expensive, automated exfiltration tools."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 90,
    "category": "Incident Response",
    "difficulty": "medium",
    "question": "In the Lockheed Martin Cyber Kill Chain, what is the term for Step 2, where an attacker pairs remote malware with a backdoor to create a payload?",
    "hint": "This step happens after research but before the actual delivery to the victim.",
    "explanation": "Weaponization involves the creation of an automated tool to deliver a malware payload, often tailored to the vulnerabilities discovered during reconnaissance. By identifying the artifacts of this phase, such as specific weaponizer tools or file metadata, defenders can build better IDS signatures. Strategically, understanding how an attacker weaponizes their tools helps organizations anticipate future attack vectors. Breaking the chain at this stage prevents the weapon from ever being delivered to its target.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "Weaponization",
      "weaponization"
    ]
  },
  {
    "id": 91,
    "category": "Incident Response",
    "difficulty": "medium",
    "question": "Which node in the Diamond Model of Intrusion Analysis represents the network path, such as proxy servers or IP addresses, used by an adversary to maintain control?",
    "hint": "Think about the intermediary servers and protocols used during an attack.",
    "explanation": "The infrastructure node represents the physical or logical communications paths an adversary uses to reach the victim and maintain command and control. By identifying and blocking this infrastructure, defenders can cut off an attacker's ability to issue commands to their malware. This node is often identified through firewall, DNS, and proxy logs. Strategically, mapping an adversary's infrastructure is a primary step in disrupting an ongoing intrusion and preventing lateral movement.",
    "type": "single",
    "options": [
      "Victim",
      "Capability",
      "Infrastructure",
      "Methodology"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 92,
    "category": "Incident Response",
    "difficulty": "medium",
    "question": "What is the specific term for the 7th and final step of the Cyber Kill Chain, where the threat actor achieves their final goal, such as data theft or system destruction?",
    "hint": "This is the 'hands on keyboard' phase where the reward of the attack is reaped.",
    "explanation": "Actions on Objectives is the final phase where the attacker extracts data, destroys systems, or achieves other malicious goals. At this stage, the adversary is deeply rooted in the network and is much harder to remove. Defenders must use forensic evidence and network packet captures to understand the extent of the damage. Strategically, the goal of all previous security layers is to prevent an adversary from ever reaching this final, damaging stage.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "Actions on Objectives",
      "actions on objectives"
    ]
  },
  {
    "id": 93,
    "category": "Incident Response",
    "difficulty": "medium",
    "question": "In the Diamond Model, what is the strategic value of documenting 'Meta-features' such as 'Result' and 'Timestamp'?",
    "hint": "Consider how knowing 'when' things happened and the 'impact' (Result) helps group malicious activity.",
    "explanation": "Meta-features like Timestamp and Result allow analysts to group related events and understand whether an intrusion compromised confidentiality, integrity, or availability. This correlation is essential for visualizing the progression of a complex attack through the network over time. By analyzing the 'Result,' an organization can determine the severity of a breach and prioritize recovery efforts. Strategically, meta-features provide the context needed to transform isolated alerts into a comprehensive narrative of an intrusion.",
    "type": "single",
    "options": [
      "They help correlate disparate events into a single campaign and assess what the adversary gained.",
      "They identify the physical serial numbers of the hardware used by the attacker.",
      "They automatically resolve the IP addresses of the adversary's command server.",
      "They replace the need for the 'Infrastructure' node in a modern SOC analysis."
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 94,
    "category": "Incident Response",
    "difficulty": "medium",
    "question": "According to the NIST 800-61r2 Incident Response Life Cycle, which phase focuses on restoring systems to normal operations and verifying that the vulnerability is remediated?",
    "hint": "This phase involves the use of clean backups and system testing.",
    "explanation": "The recovery portion of this phase involves getting business operations back to normal by restoring data from clean backups and ensuring that the original exploit vector is closed. This often requires extensive testing to ensure that the environment is truly safe before returning to production. The speed and accuracy of this phase directly affect the total financial impact of the incident. Strategically, successful recovery ensures business continuity while preventing a reoccurrence of the same threat.",
    "type": "single",
    "options": [
      "Preparation",
      "Detection and Analysis",
      "Containment, Eradication, and Recovery",
      "Post-Incident Activity"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 95,
    "category": "Incident Response",
    "difficulty": "medium",
    "question": "What is the term for the process in which a cybersecurity analyst uses the results of one forensic event to identify a new node, such as an IP address or capability, in the Diamond Model?",
    "hint": "This term describes moving from one piece of evidence to the next to build an investigation.",
    "explanation": "Pivoting allows an analyst to move from a known piece of information, such as a malware sample, to discover other elements of the attack, such as the command-and-control infrastructure. This iterative process is essential for mapping out the full extent of a complex intrusion. Each 'pivot' reveals more about the adversary's tactics and helps the defender build a complete picture of the threat. Strategically, pivoting is the core investigative technique used to uncover hidden parts of an adversary's presence.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "Pivoting",
      "pivoting"
    ]
  },
  {
    "id": 96,
    "category": "Incident Response",
    "difficulty": "medium",
    "question": "What is the primary strategic role of the 'Legal Department' as a stakeholder during the incident response process?",
    "hint": "Think about the risk of lawsuits and the legal admissibility of collected evidence.",
    "explanation": "The legal department provides critical guidance to ensure that the organization's response does not create additional liability or violate privacy laws. They advise on the proper handling of evidence to ensure it can be used in court and help manage the organization's exposure during a lawsuit. Involving legal early is a best practice for protecting the business from the secondary fallout of a data breach. Strategically, the legal department bridges the gap between technical response and broader organizational risk.",
    "type": "single",
    "options": [
      "To perform the technical extraction of malware from infected endpoints.",
      "To ensure that evidence collection and response policies do not violate local or federal guidelines.",
      "To provide physical security for facilities where digital evidence is stored.",
      "To direct the technical eradication of malware from endpoints."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 97,
    "category": "Incident Response",
    "difficulty": "medium",
    "question": "In the Lockheed Martin Cyber Kill Chain, which initial step is characterized by the threat actor researching targets and gathering intelligence through social media or public websites?",
    "hint": "This is the very first step of the chain where targets are selected.",
    "explanation": "Reconnaissance is the phase where an attacker identifies and selects their targets based on information gathered from public sources. This intelligence informs the attacker on whether an attack is worthwhile and which vulnerabilities are most likely to yield success. Defenders can disrupt this phase by monitoring web logs and prioritizing the protection of high-value employees targeted by reconnaissance. Strategically, breaking the chain at this first step is the most cost-effective and least damaging outcome for the organization.",
    "type": "single",
    "options": [
      "Weaponization",
      "Reconnaissance",
      "Delivery",
      "Exploitation"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 98,
    "category": "Incident Response",
    "difficulty": "medium",
    "question": "Why is 'Post-Incident Activity' described as a self-reinforcing learning process within the NIST framework?",
    "hint": "Think about how documenting successes and failures helps a team grow.",
    "explanation": "The post-incident phase involves a comprehensive review of the response to identify what went well and what failed, leading to improvements in policies and tools. By documenting these lessons, the organization continuously matures its security posture and response capability. This phase is critical for ensuring that the same vulnerability is not exploited twice. Strategically, a commitment to this learning process is what separates a novice security team from a world-class incident response capability.",
    "type": "single",
    "options": [
      "It is the phase where the organization pays a ransom to recover encrypted data.",
      "It uses 'lessons learned' from an incident to improve the handling of future security events.",
      "It identifies which specific employees are to be terminated for causing the breach.",
      "It is the only phase where the CSIRT is allowed to use forensic bit-level copies."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 99,
    "category": "Incident Response",
    "difficulty": "medium",
    "question": "What is the specific acronym used for the two-way communications channel created between a compromised target and an outside server in Step 6 of the Cyber Kill Chain?",
    "hint": "This refers to the infrastructure used by the threat actor to manipulate the target.",
    "explanation": "Command and Control (C2) channels are essential for malware to receive instructions and exfiltrate data from a compromised network. Detecting these communications, often over protocols like DNS or HTTP, allows analysts to identify which hosts have been infected. Disrupting these channels is a critical step in containing an active intrusion and preventing the attacker from achieving their objectives. Strategically, C2 detection is a high-priority activity for the modern Security Operations Center.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "CnC",
      "C2",
      "Command and Control"
    ]
  },
  {
    "id": 100,
    "category": "Incident Response",
    "difficulty": "medium",
    "question": "In the Diamond Model, if an adversary uses a specific type of ransomware to exploit a victim, that ransomware is categorized as which core feature?",
    "hint": "This refers to the tools and techniques used to carry out the actual attack.",
    "explanation": "A 'capability' in the Diamond Model is any tool, technique, or malware that an adversary uses to achieve their desired outcome. Understanding the adversary's capabilities allows defenders to prioritize the implementation of specific security controls and patches. If a certain tool is known to be part of an adversary's arsenal, the organization can deploy specific signatures to detect its use. Strategically, mapping capabilities helps the organization focus its limited defensive resources on the most relevant technical threats.",
    "type": "single",
    "options": [
      "Infrastructure",
      "Capability",
      "Adversary",
      "Methodology"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 101,
    "category": "Cloud & Virtualization",
    "difficulty": "hard",
    "question": "An enterprise architect must deploy a virtualization solution where the guest operating system runs directly on the hardware platform to maximize performance. Which hypervisor type is required, and what specific architectural vulnerability represents the greatest risk to the physical host?",
    "hint": "Consider the proximity of the guest OS to the hardware and the risk of privilege escalation to the host.",
    "explanation": "A Type 1 hypervisor, also known as hardware virtualization, allows the guest operating system to run directly on the hardware platform under the control of the host system. This architectural proximity provides superior performance but introduces the risk of 'VM Escape,' where an attacker compromises a virtual machine and successfully gains access to the underlying physical host. This differs from 'Application-level container breakout,' which is a risk specific to container engines like Docker rather than Type 1 hypervisors. Distractors involving Type 2 hypervisors are incorrect because those hypervisors run as applications on a host OS (hosted virtualization) and do not run directly on the hardware. While 'Host OS file system traversal' is a risk for Type 2 hypervisors, it does not apply to the hardware-direct nature of a Type 1 deployment.",
    "type": "single",
    "options": [
      "Type 1 Hypervisor; VM Escape to the host machine",
      "Type 1 Hypervisor; Application-level container breakout",
      "Type 2 Hypervisor; Latency-induced kernel panic",
      "Type 2 Hypervisor; Host OS file system traversal"
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 102,
    "category": "Cloud & Virtualization",
    "difficulty": "hard",
    "question": "When contrasting containerization with traditional Virtual Machines (VMs), which of the following security implications are specific to the shared kernel model utilized by Docker?",
    "hint": "Identify the risks associated with OS-level virtualization versus full hardware abstraction.",
    "explanation": "Containers utilize OS-level virtualization to deliver software in packages, meaning they share the host's kernel and only package the application and its dependencies. If a user is granted elevated privileges within a container, the lack of total OS isolation allows for a potential compromise of the underlying host operating system. The distractor claiming containers provide 'stronger isolation' is incorrect, as traditional VMs include a full guest OS, which offers a more robust security boundary than the shared kernel of a container. Furthermore, the claim that a 'container breakout is technically impossible' is a fallacy; container breakouts remain a viable threat if the container engine or kernel is misconfigured or vulnerable. Kubernetes and Docker manage these environments, but they do not eliminate the architectural risks inherent in sharing a single kernel across multiple instances.",
    "type": "multi",
    "options": [
      "Elevated privileges within a container can lead to a compromise of the underlying host OS.",
      "Containers provide stronger isolation than VMs by including a dedicated guest OS.",
      "A container breakout is technically impossible due to the engine's emulation layer.",
      "Containers consist only of the application and its dependencies, relying on an engine for OS-level virtualization."
    ],
    "correct": [
      0,
      3
    ],
    "selectCount": 2,
    "acceptedAnswers": []
  },
  {
    "id": 103,
    "category": "Cloud & Virtualization",
    "difficulty": "hard",
    "question": "In a standard Platform as a Service (PaaS) deployment, which party is primarily responsible for the security of the underlying operating system and the physical infrastructure?",
    "hint": "Review the shared responsibility matrix for PaaS compared to IaaS and SaaS.",
    "explanation": "Under the cloud shared responsibility model, the Cloud Service Provider (CSP) is responsible for the security of the operating system, network control, and physical infrastructure in a PaaS model. The client typically remains responsible for the data and the application, though some identity management tasks may be shared. The distractor 'The Client' is incorrect in this context because the client is only responsible for the OS in an Infrastructure as a Service (IaaS) model. The option suggesting responsibility is 'shared equally' is misleading, as the matrix defines specific, distinct ownership layers rather than an even split across all domains. While an MSSP might be contracted, they do not hold the primary responsibility for the CSP's underlying infrastructure or the OS provided as part of the PaaS stack.",
    "type": "single",
    "options": [
      "The Client",
      "The Cloud Service Provider (CSP)",
      "Responsibility is shared equally between the Client and the CSP",
      "A third-party Managed Security Service Provider (MSSP)"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 104,
    "category": "Cloud & Virtualization",
    "difficulty": "hard",
    "question": "A smart city project requires sub-millisecond latency for traffic sensor data processing. Which characteristics of Fog Computing justify its implementation over traditional Cloud or Edge architectures?",
    "hint": "Focus on the network hierarchy and where the processing nodes are located.",
    "explanation": "Fog computing distributes computing resources between the device and the cloud data center, specifically utilizing IoT gateways or fog nodes within the local area network. This proximity to the data source makes it essential for millisecond-critical applications like autonomous vehicles or smart city sensors. The distractor claiming it 'eliminates the need' for cloud communication is incorrect, as fog nodes often aggregate data to be periodically synced with the centralized cloud. Additionally, the statement that 'Edge computing provides a middle layer' is a reversal of terms; edge computing happens directly on the sensor/device, whereas fog computing is the middle layer that handles more complex processing than a single edge sensor. This hierarchical distribution allows for localized response times while maintaining global visibility.",
    "type": "multi",
    "options": [
      "Data is processed within an IoT gateway or fog node situated in the local area network.",
      "Fog computing eliminates the need for any communication with a centralized cloud center.",
      "Fog computing is critical for applications where millisecond latency is unacceptable.",
      "Edge computing provides a middle layer that can handle more complex processing than a fog node."
    ],
    "correct": [
      0,
      2
    ],
    "selectCount": 2,
    "acceptedAnswers": []
  },
  {
    "id": 105,
    "category": "Cloud & Virtualization",
    "difficulty": "hard",
    "question": "A consortium of energy companies shares a cloud platform to comply with specific regulatory data-sovereignty requirements. Which cloud deployment model best describes this environment?",
    "hint": "This model is shared by organizations with similar industry-specific concerns.",
    "explanation": "A community cloud is a collaborative effort where multiple organizations within a specific industry, such as healthcare or energy, share a common platform to address mutual needs. Public clouds, by contrast, are hosted for the general public and offer less control over data residency. Private clouds are restricted to a single organization and, while highly secure, do not involve the multi-organizational sharing characteristic of a community cloud. Hybrid clouds combine public and private elements but do not specifically define the industry-centric collaborative model described. Community clouds are ideal for meeting niche regulatory requirements while sharing the costs of specialized infrastructure.",
    "type": "single",
    "options": [
      "Public Cloud",
      "Private Cloud",
      "Community Cloud",
      "Hybrid Cloud"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 106,
    "category": "Cloud & Virtualization",
    "difficulty": "hard",
    "question": "An organization experiences a breach via an unpatched, forgotten development server. What cloud-specific management failure does this represent, and what is its primary security risk?",
    "hint": "This issue stems from the ease of creating virtual instances without adequate lifecycle management.",
    "explanation": "VM Sprawl occurs when an organization creates many virtual instances that are not properly managed, maintained, or audited. These instances eventually become outdated and miss critical security patches, serving as easy entry points for threat actors. The distractor 'VM Escape' refers to the technical act of jumping from a guest to a host, which is a vulnerability type rather than the management failure described. 'Cloud Misconfiguration' is a broad term for incorrect setups, but it doesn't specifically address the proliferation of unmanaged instances. 'Insider Threat' focuses on the intent of the actor, whereas the scenario focuses on the operational neglect of forgotten servers. Implementing rigorous logging and auditing of all cloud resources is the essential mitigation for sprawl.",
    "type": "single",
    "options": [
      "VM Escape; Host compromise via guest OS privileges",
      "VM Sprawl; Outdated and vulnerable instances that are not monitored",
      "Cloud Misconfiguration; Incorrectly set up network interfaces",
      "Insider Threat; Malicious actions by a trusted contractor"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 107,
    "category": "Cloud & Virtualization",
    "difficulty": "hard",
    "question": "When securing virtual machine instances, which of the following actions align with the principle of defense-in-depth and the reduction of the attack surface?",
    "hint": "Apply layered security measures at the network, OS, and account levels.",
    "explanation": "Securing a VM requires the same rigor as a physical machine, starting with account management (deactivating defaults) and network hygiene (disabling unneeded ports). Planning subnet placement and using host-level security groups ensures that the instance is isolated from unnecessary external exposure. The distractor 'Rely exclusively on the CSP' is incorrect because security is a shared responsibility, and the client must secure the guest OS and its configurations. Similarly, 'opening all ports' for SDK compatibility is a dangerous practice that significantly increases the attack surface. Effective defense-in-depth requires active management of the OS, applications, and network access controls within the virtual environment.",
    "type": "multi",
    "options": [
      "Deactivate default user accounts and enforce password complexity policies.",
      "Disable unneeded ports and services within the guest OS.",
      "Configure host-level security groups to restrict traffic to necessary subnets.",
      "Rely exclusively on the CSP's platform-level DDoS protection.",
      "Open all ports to ensure compatibility with third-party software development kits (SDKs)."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "selectCount": 3,
    "acceptedAnswers": []
  },
  {
    "id": 108,
    "category": "Cloud & Virtualization",
    "difficulty": "hard",
    "question": "Identify the cloud service model where the provider is responsible for the physical infrastructure (hardware, servers, and storage), while the user is responsible for the operating system, applications, and data.",
    "hint": "This model provides raw virtualized computing resources on a subscription basis.",
    "explanation": "Infrastructure as a Service (IaaS) provides virtualized computing resources over the internet where the provider hosts the hardware but the client maintains control over the software stack. In this model, the client is responsible for patching the operating system and managing application security. This contrasts with PaaS and SaaS, where the CSP takes on responsibility for the OS and the application respectively. IaaS is the most flexible cloud model, allowing organizations to scale raw compute and storage without the capital expenditure of physical data centers. It is the foundation of modern cloud-first architectures.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "IaaS",
      "Infrastructure as a Service"
    ]
  },
  {
    "id": 109,
    "category": "Cloud & Virtualization",
    "difficulty": "hard",
    "question": "Which technology allows for the decoupling of network control from physical hardware, facilitating granular network isolation and the application of security groups based on software criteria?",
    "hint": "This technology enables the creation of virtual private clouds and microsegmentation.",
    "explanation": "Software-defined networks (SDN) decouple network control from the underlying physical hardware, enabling flexible and secure network isolation. This allows for the implementation of 'security groups' which function as virtual firewalls based on software-defined rules rather than physical port constraints. The distractor 'Type 1 Hypervisor' is incorrect because it manages virtualized compute resources, not the network fabric itself. 'API' refers to the interface for interacting with cloud services, while 'Thin Client VDI' is a remote desktop delivery method. SDN is the critical enabler for microsegmentation, allowing organizations to run multiple isolated virtual networks on shared physical infrastructure.",
    "type": "single",
    "options": [
      "Software-Defined Networks (SDN)",
      "Type 1 Hypervisor",
      "Application Programming Interface (API)",
      "Thin Client VDI"
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 110,
    "category": "Cloud & Virtualization",
    "difficulty": "hard",
    "question": "A threat actor compromises a reputable cloud service and uses its high-reputation IP space to host phishing pages and malware. According to the Cloud Security Alliance (CSA), which threat does this represent?",
    "hint": "This threat involves the weaponization of cloud resources against other entities.",
    "explanation": "Abuse of cloud services occurs when threat actors use compromised cloud resources to target other entities, leveraging the provider's respected reputation to bypass security filters. Phishing and malware hosting are classic examples of this abuse, as the traffic appears to originate from a legitimate source. The distractor 'Cloud Misconfiguration' is incorrect because it refers to setup errors by the client, not the malicious use of the infrastructure by an external actor. 'Limited Cloud Usage Visibility' refers to the client's inability to see internal traffic, and 'Insecure Software UI' refers to vulnerable management portals. This highlight the responsibility of CSPs to monitor their environments for unauthorized or malicious utilization.",
    "type": "single",
    "options": [
      "Abuse of Cloud Services",
      "Cloud Misconfiguration",
      "Limited Cloud Usage Visibility",
      "Insecure Software User Interface"
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 111,
    "category": "Digital Forensics",
    "difficulty": "hard",
    "question": "In accordance with the order of volatility established by IETF RFC 3227, which of the following evidence sources must be captured FIRST during a forensic investigation?",
    "hint": "Focus on the data that is lost most rapidly due to power loss or routine system processes.",
    "explanation": "According to IETF RFC 3227, digital evidence must be collected starting with the most volatile sources to prevent data loss. Memory registers and CPU caches are the most volatile and are lost instantly if power is removed, making them the first priority. Distractors like the 'Routing table and ARP cache' are highly volatile but reside slightly lower in the hierarchy than CPU-bound data. 'Temporary file systems' and 'Fixed disks' are considered non-volatile or less volatile as they reside on physical media. Archival media and backups are the least volatile, often being captured last. Failure to capture registers and caches first can result in the loss of encrypted keys or active process indicators that exist only in CPU memory.",
    "type": "single",
    "options": [
      "Memory registers and caches",
      "Routing table and ARP cache",
      "Temporary file systems",
      "Archival media and backups"
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 112,
    "category": "Digital Forensics",
    "difficulty": "hard",
    "question": "A forensic analyst is presenting evidence that consists of an original, bit-for-bit archive of a storage device that has been proven to be unaltered. How is this evidence classified in a legal proceeding?",
    "hint": "Distinguish between the original state of evidence and evidence that merely supports a hypothesis.",
    "explanation": "Best evidence refers to data in its original, unaltered state, such as the original storage device or a verified bit-for-bit archive. This is considered the most reliable form of evidence in a court of law. Distractors such as 'Indirect Evidence' (or 'Circumstantial Evidence') are incorrect because they require combination with other facts to establish a hypothesis rather than proving a fact directly. 'Corroborating Evidence' is also incorrect as it serves to support assertions already developed from the best evidence rather than being the primary source itself. Identifying best evidence is crucial for the prosecution as it carries the highest evidentiary weight. Analysts must use hashing to prove that this 'best' state has been maintained throughout the chain of custody.",
    "type": "single",
    "options": [
      "Best Evidence",
      "Indirect Evidence",
      "Corroborating Evidence",
      "Circumstantial Evidence"
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 113,
    "category": "Digital Forensics",
    "difficulty": "hard",
    "question": "What mathematical mechanism is used to verify that an investigated disk image is identical to the archived original, thereby proving the integrity of the digital evidence?",
    "hint": "This process produces a unique fixed-length value or 'fingerprint' for a set of data.",
    "explanation": "A hash function is the primary mechanism used to ensure data integrity during a forensic investigation. By creating a hash (or checksum) of the original evidence and comparing it to the hash of the working copy, analysts can prove that no tampering or accidental alteration has occurred. If even a single bit of data changes, the resulting hash value will be entirely different. This process is essential for meeting the requirements of the chain of custody and ensuring evidence is admissible. Common hash functions include MD5, SHA-1, and SHA-256. Without hashing, there is no technical way to certify that the evidence was not modified during the collection or analysis phases.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "Hash",
      "Hashing",
      "Checksum",
      "Cryptographic hash"
    ]
  },
  {
    "id": 114,
    "category": "Digital Forensics",
    "difficulty": "hard",
    "question": "Under the NIST SP 800-86 four-phase process, in which phase does an analyst correlate data from multiple sources to reconstruct an attack timeline and document people, places, and events?",
    "hint": "This phase follows the technical extraction and decryption of raw data.",
    "explanation": "The Analysis phase of the NIST 800-86 process focuses on drawing conclusions from the data extracted during the previous steps. It involves correlating information from multiple sources to document salient features like the people, places, times, and events associated with the incident. The distractor 'Examination' is incorrect because that phase is focused on the technical extraction, decompression, and decryption of data, not the interpretation of its meaning. 'Collection' is the initial identification and acquisition of data, while 'Reporting' is the final presentation of findings. Analysis is the most cognitive phase, where the analyst transforms refined data into actionable intelligence. This phase is critical for moving from technical indicators to the attribution of a threat actor.",
    "type": "single",
    "options": [
      "Collection",
      "Examination",
      "Analysis",
      "Reporting"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 115,
    "category": "Digital Forensics",
    "difficulty": "hard",
    "question": "According to US HIPAA regulations, if a digital forensic investigation certifies that a data breach affected more than 500 individuals in a single jurisdiction, which entity MUST be notified in addition to the affected individuals?",
    "hint": "Consider the transparency requirements for large-scale compromises of patient information.",
    "explanation": "HIPAA regulations mandate that if a breach of patient information affects more than 500 individuals in a state or jurisdiction, the organization must notify both the individuals and the media. This legal requirement necessitates high-quality forensics to accurately certify the number of impacted records. The distractors 'FBI' and 'local police' are incorrect because, while they may be involved in a public investigation, HIPAA specifically dictates media notification as a regulatory requirement for scale. The 'CMMC board' is unrelated to HIPAA compliance, as CMMC is a DoD supply chain standard. Forensic analysts must ensure their findings are robust enough to withstand the scrutiny of both regulators and the public eye.",
    "type": "single",
    "options": [
      "The Media",
      "The Federal Bureau of Investigation (FBI)",
      "The local police department",
      "The Cybersecurity Maturity Model Certification (CMMC) board"
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 116,
    "category": "Digital Forensics",
    "difficulty": "hard",
    "question": "Which of the following are essential components of a rigorous Chain of Custody record for digital evidence?",
    "hint": "Identify the documentation required to prove the evidence was handled securely from collection to courtroom.",
    "explanation": "A chain of custody must document every individual who handled the evidence, the times and places of handling, and who had physical access while the evidence was in storage. This prevents claims of tampering and ensures the evidence's credibility. The distractor 'A list of the adversary's TTPs' is incorrect because TTPs are part of attack attribution, not the physical handling of evidence. Similarly, the 'disaster recovery site location' is irrelevant to the forensic chain of custody. Restricting access to essential personnel and maintaining impeccable records are the hallmarks of a professional forensic process. Without this, even the most conclusive best evidence can be dismissed in legal proceedings.",
    "type": "multi",
    "options": [
      "Detailed records of all personnel who had physical access to the evidence while stored.",
      "A list of the adversary's Tactics, Techniques, and Procedures (TTP).",
      "Documentation of who discovered and collected the evidence.",
      "A record of the organization's disaster recovery site location."
    ],
    "correct": [
      0,
      2
    ],
    "selectCount": 2,
    "acceptedAnswers": []
  },
  {
    "id": 117,
    "category": "Digital Forensics",
    "difficulty": "hard",
    "question": "To prevent the loss of critical evidence stored in volatile memory, what should a user or first responder do when a system is suspected of being infected?",
    "hint": "Think about the impact of power cycles on the contents of RAM.",
    "explanation": "Volatile memory (RAM) contains data that is lost the moment a system is powered off or rebooted. Therefore, specialized forensic tools must be used to capture and preserve RAM while the system is still running. The distractor 'Immediately disconnect the power' is a major mistake in digital forensics as it destroys the most volatile evidence, such as routing tables and encryption keys. Likewise, 'performing a hard reboot' clears the very malicious processes an analyst needs to investigate. Moving the machine is a physical security step but does not address the fragility of the digital evidence. Analysts must capture the memory registers and RAM as the first step in the collection order.",
    "type": "single",
    "options": [
      "Immediately disconnect the power to stop the infection from spreading.",
      "Use specialized tools to preserve volatile memory before the device is shut down.",
      "Perform a hard reboot to clear the malicious processes from the kernel.",
      "Move the machine to an isolated physical location before taking any technical action."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 118,
    "category": "Digital Forensics",
    "difficulty": "hard",
    "question": "During which phase of the NIST SP 800-86 digital forensics process would an analyst perform decompression or decryption of collected data and remove irrelevant information?",
    "hint": "This phase focuses on technical extraction to make data ready for conclusion-drawing.",
    "explanation": "The Examination phase involves the technical extraction of information from the collected data, including decompressing or decrypting files and filtering out irrelevant data. This phase is often difficult and time-consuming due to the volume of modern datasets. The distractor 'Analysis' is incorrect because it involves the higher-level interpretation of the extracted data, not the technical preparation of it. 'Collection' is merely the acquisition phase, and 'Reporting' is the final presentation phase. Successful examination ensures that the subsequent analysis is based on readable, relevant data. Analysts in this phase must be careful not to alter the bit-level integrity of the files they are decrypting.",
    "type": "single",
    "options": [
      "Collection",
      "Examination",
      "Analysis",
      "Reporting"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 119,
    "category": "Digital Forensics",
    "difficulty": "hard",
    "question": "Which forensic principle dictates that analysis should only be performed on bit-level copies of the original media to prevent the alteration of metadata such as timestamps?",
    "hint": "Metadata can be changed by the simple act of opening a file on the original media.",
    "explanation": "The principle of data integrity and preservation requires that investigators work only on copies of the original evidence. Opening a file on the original media can alter its timestamps, which are critical forensic indicators of when an event occurred. Distractors like 'Rapid Triage' are incorrect as they focus on speed rather than the preservation of metadata. 'Stealth Reconnaissance' and 'Automated Indicator Sharing' are related to threat detection and intelligence, not the physical preservation of forensic media. By working on bit-level copies, an analyst can always refer back to the untampered original to prove the validity of their findings. This practice is non-negotiable for ensuring evidence stands up in court.",
    "type": "single",
    "options": [
      "Data Integrity and Preservation",
      "Rapid Triage",
      "Stealth Reconnaissance",
      "Automated Indicator Sharing"
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 120,
    "category": "Digital Forensics",
    "difficulty": "hard",
    "question": "Based on the RFC 3227 collection order, which of the following evidence sources are categorized as 'non-volatile' media?",
    "hint": "These sources retain their data even when power is disconnected.",
    "explanation": "Non-volatile media, such as fixed disks, removable drives, and remote logging data, retain their contents without a constant power supply. These are captured later in the forensic collection process after more fragile data is secured. Distractors like 'Memory registers and caches' are the most volatile sources and must be captured first. The 'Routing table and process table' are also highly volatile and reside in RAM, meaning they would be lost if the machine was powered down. Understanding the distinction between volatile and non-volatile data ensures that an investigator does not inadvertently destroy evidence through an incorrect sequence of acquisition. Archival media like tape backups are considered the least volatile of all.",
    "type": "multi",
    "options": [
      "Fixed and removable disks",
      "Remote logging and monitoring data",
      "Memory registers and caches",
      "Routing table and process table"
    ],
    "correct": [
      0,
      1
    ],
    "selectCount": 2,
    "acceptedAnswers": []
  },
  {
    "id": 121,
    "category": "Incident Response",
    "difficulty": "hard",
    "question": "In the Cyber Kill Chain model, how is the 'Weaponization' phase distinguished from the 'Exploitation' phase?",
    "hint": "One phase involves the development of a payload, while the other involves the execution of code on a target.",
    "explanation": "Weaponization is the preparation phase where an adversary pairs malware with a backdoor to create a deployable payload based on discovered vulnerabilities. Exploitation is the actual execution of that weapon to break a vulnerability and gain initial control. The distractor 'researching target information' belongs to the Reconnaissance phase, not Weaponization. 'Achieving the ultimate goal' is Step 7: Actions on Objectives, and 'delivery via email' is Step 3: Delivery. If a weapon is poorly designed during Weaponization, the Exploitation phase may cause system crashes or reboots, alerting defenders to the attack. Breaking the chain at any point before Step 7 successfully thwarts the threat actor.",
    "type": "single",
    "options": [
      "Weaponization involves pairing malware with a backdoor to create a payload, while Exploitation involves triggering that code on a vulnerable system.",
      "Weaponization involves researching target information, while Exploitation involves the delivery of the weapon via email.",
      "Weaponization is where the attacker achieves their ultimate goal, while Exploitation is where they establish command and control.",
      "Weaponization focuses on social engineering, while Exploitation focuses on network scanning."
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 122,
    "category": "Incident Response",
    "difficulty": "hard",
    "question": "At which stage of the Cyber Kill Chain is a threat actor considered to have 'hands on keyboard' access and is actively achieving their original objective?",
    "hint": "This is the final step where the adversary reaps the rewards of a successful intrusion.",
    "explanation": "Actions on Objectives is the seventh and final step of the Cyber Kill Chain where the attacker achieves their goal, such as exfiltrating data, destroying systems, or mining cryptocurrency. Distractors like 'Command & Control' are incorrect because they represent the establishment of the communication channel, not the final fulfillment of the mission. 'Installation' is the step where a persistent backdoor is created, and 'Exploitation' is the initial gaining of access. By the time an attacker reaches Actions on Objectives, they are deeply rooted and difficult to remove. The primary goal of a SOC is to detect and stop the attack much earlier in the chain to prevent this final stage. Forensic evidence is often used here to conduct a damage assessment.",
    "type": "single",
    "options": [
      "Command & Control (CnC)",
      "Installation",
      "Actions on Objectives",
      "Exploitation"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 123,
    "category": "Incident Response",
    "difficulty": "hard",
    "question": "An analyst is using the Diamond Model to characterize an intrusion event. Which of the following are 'Meta-features' that add essential context to the four core features of the model?",
    "hint": "Meta-features extend the model to include elements like timing, flow, and purpose.",
    "explanation": "The Diamond Model uses Meta-features like Timestamp, Phase, Result, Direction, Methodology, and Resources to expand on the four core features. Distractors 'Adversary', 'Victim', 'Capability', and 'Infrastructure' are incorrect because they are the core features of the model, not meta-features. Methodology is used to classify the general type of event (e.g., phishing), while Resources describe external assets used by the adversary like funds or specialized knowledge. Timestamp is critical for grouping related malicious activities into a coherent timeline. Understanding these meta-features allows an analyst to move beyond a single event into identifying broader campaign patterns. Direction indicates the flow of the event across the diamond nodes, such as Infrastructure-to-Victim.",
    "type": "multi",
    "options": [
      "Timestamp and Methodology",
      "Direction and Resources",
      "Adversary and Victim",
      "Capability and Infrastructure"
    ],
    "correct": [
      0,
      1
    ],
    "selectCount": 2,
    "acceptedAnswers": []
  },
  {
    "id": 124,
    "category": "Incident Response",
    "difficulty": "hard",
    "question": "Based on the Diamond Model's concept of 'pivoting,' if an analyst identifies a piece of malware (Capability) and discovers it contains hardcoded CnC domain names, what is the next logical step to identify the Infrastructure?",
    "hint": "Infrastructure involves the network paths or addresses used to maintain control.",
    "explanation": "Pivoting involves using one known feature to discover another corner of the Diamond. In this scenario, moving from a known Capability (malware) to Infrastructure requires resolving the domain names to IP addresses. These IPs can then be used to investigate ownership and potentially reveal the Adversary. The distractor 'web search for public relations data' is a Reconnaissance task, not a pivot to infrastructure. 'Updating training materials' is a mitigation step, and 'identifying the MAC address' helps identify the Victim, but not the Infrastructure used for command and control. This systematic movement allows analysts to build a complete picture of an intrusion thread by connecting disparate data points.",
    "type": "single",
    "options": [
      "Resolve the CnC domain names to a list of IP addresses.",
      "Perform a web search for the victim organization's public relations data.",
      "Update the organization's user security awareness training materials.",
      "Identify the physical MAC address of the victim's workstation."
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 125,
    "category": "Threat Intelligence",
    "difficulty": "hard",
    "question": "In the MITRE ATT&CK Framework, how are 'Tactics' distinguished from 'Techniques'?",
    "hint": "Tactics represent the 'why' or technical goal, while techniques represent the 'how.'",
    "explanation": "The MITRE ATT&CK Framework uses a hierarchy: Tactics are the 'why' (technical goals), Techniques are the 'how' (methods), and Procedures are the specific real-world actions. The distractor claiming Tactics are 'Procedures' is incorrect, as Procedures are the most granular level of the framework. The idea that Tactics 'only apply to nation-states' is false; the framework is based on observed behaviors of all threat actor types. These terms are not synonymous, as a single Tactic like 'Defense Evasion' can be achieved through dozens of distinct Techniques. This framework helps defenders move from identifying individual attacks to understanding the behavioral TTPs of the attacker.",
    "type": "single",
    "options": [
      "Tactics are technical goals (e.g., Persistence), while techniques are specific methods used to achieve them (e.g., Modify Registry).",
      "Tactics are real-world specific actions (Procedures), while techniques are generalized goals.",
      "Tactics only apply to nation-state actors, while techniques apply to script kiddies.",
      "Tactics and techniques are synonymous terms in the ATT&CK Matrix."
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 126,
    "category": "Incident Response",
    "difficulty": "hard",
    "question": "In the Cyber Kill Chain, identify the phase where the attacker establishes a persistent backdoor to ensure continued access, often by adding services or AutoRun keys that survive a system reboot.",
    "hint": "This phase occurs after exploitation but before the establishment of a command channel.",
    "explanation": "The Installation phase is where the adversary creates a persistent backdoor to allow for continued access to the target system. This must survive antimalware scans and reboots to be effective, often involving the modification of system files or registry keys to make the malware appear as part of the operating system. The distractor 'Exploitation' is incorrect as it refers to the initial gain of access, not the persistence of it. 'Command and Control' is also incorrect because it is the phase that utilizes the backdoor for communication, rather than the act of installing it. Analysts look for abnormal file creations or registry modifications to detect activity in this phase. Breaking the chain here prevents the attacker from escalating to full command and control.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "Installation"
    ]
  },
  {
    "id": 127,
    "category": "Incident Response",
    "difficulty": "hard",
    "question": "Review the following Diamond Model event data:\n\n| Feature | Data |\n| :--- | :--- |\n| Adversary | Unknown |\n| Capability | Trojan horse attached to email |\n| Infrastructure | gadgets.com email server |\n| Victim | Network Administrator NA1 |\n\nWhat is the most likely 'Phase' of this event in the Cyber Kill Chain?",
    "hint": "Identify the stage where the weapon is transmitted to the target via a specific vector.",
    "explanation": "The Delivery phase involves transmitting the weapon to the target via vectors such as email, websites, or USB media. The scenario describes an email containing a Trojan Horse being sent to a network administrator, which is the hallmark of the Delivery phase. The distractor 'Reconnaissance' is incorrect because the research phase (finding the email addresses) has already been completed. 'Exploitation' is also incorrect as it would only occur once the administrator opens the attachment and the code is triggered. 'Command & Control' is incorrect because the two-way communication channel has not yet been established. Blocking the email at the gateway would break the chain at the Delivery phase, preventing any subsequent exploitation. This demonstrates how the Diamond Model and Kill Chain are used together to categorize threats.",
    "type": "single",
    "options": [
      "Reconnaissance",
      "Delivery",
      "Exploitation",
      "Command & Control"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 128,
    "category": "Incident Response",
    "difficulty": "hard",
    "question": "Which of the following SOC defenses are most effective during the 'Reconnaissance' step of the Kill Chain?",
    "hint": "Defenses at this stage focus on identifying the adversary's intent and research patterns.",
    "explanation": "During the Reconnaissance phase, defenders focus on discovering the adversary's intent by analyzing web logs for suspicious scanning and data mining browser analytics. By identifying who or what technology is being researched, the SOC can prioritize defenses before a weapon is even created. The distractor 'Conduct full malware analysis' is incorrect because it is a defense for the Weaponization phase, after a payload has been identified. 'Isolate DNS traffic' is a primary defense for the Command and Control phase, as it disrupts the attacker's communication channel. Detecting recon activity is difficult but provides the earliest possible opportunity to thwart a campaign. This move from reactive to proactive defense is a core objective of modern security operations.",
    "type": "multi",
    "options": [
      "Data mine browser analytics and web log alerts for historical searching data.",
      "Prioritize defense around technologies and people that recon activity is targeting.",
      "Conduct full malware analysis and build detections for known weaponizers.",
      "Isolate DNS traffic to suspect Dynamic DNS (DDNS) servers."
    ],
    "correct": [
      0,
      1
    ],
    "selectCount": 2,
    "acceptedAnswers": []
  },
  {
    "id": 129,
    "category": "Incident Response",
    "difficulty": "hard",
    "question": "An analyst observes a host 'beaconing' to an unauthorized Internet Relay Chat (IRC) server on the internet. Which phase of the Cyber Kill Chain does this activity represent?",
    "hint": "This phase involves the establishment of a two-way communication channel for target manipulation.",
    "explanation": "The Command and Control phase involves establishing a two-way communication channel between the compromised host and the attacker's infrastructure. Beaconing to an unauthorized IRC server is a classic indicator of this phase, as the malware 'checks in' to receive instructions or exfiltrate small amounts of data. The distractor 'Exploitation' is incorrect because the vulnerability has already been triggered to get the malware on the system. 'Installation' is incorrect as the backdoor must already be installed for beaconing to occur. 'Actions on Objectives' is incorrect because it represents the final mission achievement (e.g., data theft), which happens after the command channel is established. Detecting CnC traffic is often the analyst's best chance to discover a compromised host before major damage is done.",
    "type": "single",
    "options": [
      "Exploitation",
      "Installation",
      "Command and Control (CnC)",
      "Actions on Objectives"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 130,
    "category": "Incident Response",
    "difficulty": "hard",
    "question": "How can a 'Victim' in one Diamond Model event be characterized as 'Infrastructure' in a subsequent event within a multi-stage campaign?",
    "hint": "Consider the scenario where a compromised host is used as a pivot point for a horizontal attack.",
    "explanation": "In the Diamond Model, a victim can become infrastructure when the adversary uses the compromised host to horizontally pivot to another target. For example, a compromised host might be used as a web proxy to research the next victim, masking the adversary's true location. The distractor 'providing credentials voluntarily' is an example of a Tactic during Reconnaissance, not a shift in the Diamond nodes. 'Hardware theft' and 'Insider threats' are scenarios of victim/adversary classification but do not represent the victim node becoming the infrastructure node for a new attack thread. Recognizing this transition is vital for analysts to understand how one successful intrusion facilitates the next step in a campaign. Threads of events are thus woven together, as seen in complex advanced persistent threat (APT) simulations.",
    "type": "single",
    "options": [
      "When the compromised host is used by the adversary to launch attacks or pivot to other victims.",
      "When the victim provides their credentials voluntarily during the reconnaissance phase.",
      "When the victim's hardware is physically stolen and used by the adversary off-site.",
      "When the victim and the adversary are the same entity (e.g., an insider threat)."
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 131,
    "category": "Incident Response",
    "difficulty": "hard",
    "question": "According to the NIST SP 800-61r2 incident response life cycle, which of the following activities are characteristic of the 'Containment, Eradication, and Recovery' phase?",
    "hint": "Identify actions that stop the spread of a threat and return systems to a secure state.",
    "explanation": "Phase 3 of the NIST IR life cycle focuses on stopping the threat (containment), removing its impact (eradication), and restoring normal operations (recovery). This includes using clean images to restore compromised hosts and implementing isolation to prevent lateral movement. The distractor 'Documenting lessons learned' is incorrect because it belongs to the Post-Incident Activity phase. 'Establishing an incident response policy' is a high-level administrative task that belongs in the Preparation phase. This phase often cycles back to Detection and Analysis as new information is uncovered during the recovery process. The primary goal is to minimize damage and return the organization to a functional, secure state as quickly as possible.",
    "type": "multi",
    "options": [
      "Restoring data and software from clean backup images.",
      "Implementing isolation measures to limit the impact of the threat.",
      "Documenting lessons learned to avoid future reoccurrence.",
      "Establishing an incident response policy with management commitment."
    ],
    "correct": [
      0,
      1
    ],
    "selectCount": 2,
    "acceptedAnswers": []
  },
  {
    "id": 132,
    "category": "Incident Response",
    "difficulty": "hard",
    "question": "Which CMMC maturity level specifically requires an organization to establish a 24/7 Security Operations Center (SOC) and use TTP knowledge to refine incident response execution?",
    "hint": "This level focuses on proactive refinement and continuous monitoring against advanced threats.",
    "explanation": "CMMC Level 4 requires organizations to move beyond static planning and establish a Security Operations Center (SOC) capable of 24/7 response. It also mandates the use of Tactics, Techniques, and Procedures (TTP) knowledge to proactively refine IR planning and execution. The distractor 'Level 2' is incorrect as it only requires a basic NIST-aligned plan and response procedures. 'Level 3' focuses on documentation and testing but does not mandate the 24/7 SOC. 'Level 5' is the highest level, involving systematic forensics and automated real-time responses. Level 4 represents a significant jump in maturity designed to mitigate advanced, evolving threats from nation-state actors. Certification is essential for companies seeking DoD contracts.",
    "type": "single",
    "options": [
      "Level 2",
      "Level 3",
      "Level 4",
      "Level 5"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 133,
    "category": "Incident Response",
    "difficulty": "hard",
    "question": "A data breach involves potential criminal prosecution. Which stakeholder is responsible for reviewing IR procedures to ensure they do not violate local/federal guidelines and that evidence remains admissible?",
    "hint": "This department handles the organization's legal liability and guidelines.",
    "explanation": "The Legal Department is a critical stakeholder that ensures all incident response policies, plans, and procedures comply with federal and local guidelines. Their expertise is required when an incident involves potential prosecution or lawsuits to ensure that evidence collection methods do not create legal liability. The distractor 'Human Resources' is incorrect as they focus on employee disciplinary measures. 'Public Affairs' handles media relations, and 'Information Assurance' handles technical changes like firewall rules. Best practice dictates that Legal reviews all CSIRT protocols before an incident occurs. This ensures that the organization's response is legally sound and that any evidence gathered can be used effectively in court.",
    "type": "single",
    "options": [
      "Human Resources",
      "Public Affairs",
      "Legal Department",
      "Information Assurance"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 134,
    "category": "Incident Response",
    "difficulty": "hard",
    "question": "What are the primary elements that must be included in a formal Incident Response Policy according to NIST guidelines?",
    "hint": "The policy provides the high-level roadmap and official authority for the IR program.",
    "explanation": "A NIST-aligned incident response policy must include a statement of management commitment, clear definitions of security incidents, and a prioritization of severity ratings to guide the CSIRT's actions. The distractor 'Technical SOPs for disk imaging' is incorrect because SOPs are part of the Procedures domain, not the high-level policy. 'Clean OS images' are incorrect as they are Preparation phase assets. The policy serves as the official authority that empowers the CSIRT to act during a crisis and defines the organizational structure. It should be reviewed regularly to ensure it meets the roadmap laid out by management. Without a formal policy, IR efforts often lack the necessary authority and organizational alignment.",
    "type": "multi",
    "options": [
      "Statement of management commitment and objectives.",
      "Definitions of computer security incidents and related terms.",
      "Prioritization of severity ratings and levels of authority.",
      "Technical standard operating procedures (SOPs) for disk imaging.",
      "Clean OS images and application installation files."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "selectCount": 3,
    "acceptedAnswers": []
  },
  {
    "id": 135,
    "category": "Incident Response",
    "difficulty": "hard",
    "question": "During the investigation of an internal incident, it is discovered that an employee maliciously violated user agreements. Which department is responsible for executing disciplinary measures based on the findings?",
    "hint": "This department manages the organization's formal relationship with its personnel.",
    "explanation": "Human Resources (HR) is the stakeholder responsible for performing disciplinary measures if an incident is caused by an employee's violation of agreements. While the CSIRT provides the evidence, HR handles the personnel-related consequences. The distractor 'IT Support' is incorrect because they handle the technical restoration of systems, not employee discipline. 'Legal Department' handles the legal implications and prosecution, while 'Facilities Management' handles physical security and securing evidence sites. Cooperation between the CSIRT and HR is essential to ensure that the investigation is handled fairly and that internal threats are properly mitigated. HR also helps ensure that disciplinary actions follow organizational policy and labor laws.",
    "type": "single",
    "options": [
      "IT Support",
      "Human Resources",
      "Legal Department",
      "Facilities Management"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 136,
    "category": "Incident Response",
    "difficulty": "hard",
    "question": "What is the primary function of a 'Jump Kit' during the Preparation phase of incident response?",
    "hint": "Think about the need for a portable, pre-configured response capability for field use.",
    "explanation": "A jump kit is a portable collection of pre-configured tools (forensic software, backup media) and information (network diagrams, contact lists) used to establish a swift response. The distractor 'secondary offsite data center' is incorrect as that describes a Disaster Recovery (DR) site, which is much larger in scope than a jump kit. 'Automatically detect and resolve zero-day threats' is incorrect, as this is a function of an IPS or SOAR, not a physical toolkit. It is critical to practice deploying the jump kit and to regularly update its software and documentation. This preparation ensures that the CSIRT can function effectively in the field under high stress. A jump kit minimizes time lost during the initial stages of a breach.",
    "type": "multi",
    "options": [
      "To provide a portable collection of essential tools for swift incident analysis and mitigation.",
      "To serve as a secondary offsite data center for full disaster recovery.",
      "To contain updated laptops, backup media, and critical documentation like network diagrams.",
      "To automatically detect and resolve zero-day threats without human intervention."
    ],
    "correct": [
      0,
      2
    ],
    "selectCount": 2,
    "acceptedAnswers": []
  },
  {
    "id": 137,
    "category": "Incident Response",
    "difficulty": "hard",
    "question": "Which CMMC maturity level is defined by the utilization of systematic computer forensic data gathering techniques and the secure handling/storage of forensic data?",
    "hint": "This is the highest level of maturity, incorporating automated real-time response capabilities.",
    "explanation": "CMMC Level 5 represents the peak of incident response maturity, requiring systematic forensic data gathering and the secure handling/storage of that data. It also involves developing manual and automated real-time responses to incidents that follow known patterns. The distractor 'Level 4' is incorrect because, while it includes a 24/7 SOC, it does not specifically mandate the high-level systematic forensic gathering required by Level 5. 'Level 3' and 'Level 2' are much lower on the maturity scale, focusing on testing and planning respectively. Level 5 organizations possess highly advanced capabilities for identifying and removing sophisticated actors. This level of maturity ensures that forensic data is preserved to a standard suitable for deep attack attribution and potential legal prosecution.",
    "type": "single",
    "options": [
      "Level 3",
      "Level 4",
      "Level 5",
      "Level 2"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 138,
    "category": "Incident Response",
    "difficulty": "hard",
    "question": "In the NIST incident response process life cycle, which phase is described as a 'self-reinforcing learning process' that informs future preparation?",
    "hint": "This phase occurs after the incident is resolved and focuses on long-term improvement.",
    "explanation": "Post-Incident Activity is the final phase of the NIST life cycle, focusing on documenting how the incident was managed and recommending changes to avoid reoccurrence. It is a self-reinforcing learning loop where 'lessons learned' inform the Preparation phase for future cycles. The distractor 'Preparation' is incorrect as it is the phase that receives the information from the post-incident review, not the phase that generates it. 'Detection and Analysis' and 'Containment/Recovery' are the operational phases focused on the live incident. Without the post-incident phase, an organization is destined to repeat the same operational mistakes. This phase is arguably the most critical for increasing an organization's overall cybersecurity maturity over time.",
    "type": "single",
    "options": [
      "Preparation",
      "Detection and Analysis",
      "Containment, Eradication, and Recovery",
      "Post-Incident Activity"
    ],
    "correct": [
      3
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 139,
    "category": "Incident Response",
    "difficulty": "hard",
    "question": "Which of the following elements are specifically included in an organization's Incident Response 'Plan' (as opposed to its 'Policy')?",
    "hint": "The plan details the mission, strategies, and metrics for measuring capacity.",
    "explanation": "An incident response plan provides the roadmap for the program, including strategies, goals, and metrics for measuring success. It also details how the team will communicate with internal and external organizations. The distractor 'Technical SOPs' is incorrect because SOPs belong in the Procedures domain. 'Clean OS images' are incorrect as they are Preparation assets, not part of the organizational plan. The plan must have senior management approval and define the organizational approach to IR. It ensures that all parties understand their roles before a crisis occurs. Clear metrics in the plan allow the organization to benchmark its progress in meeting security requirements.",
    "type": "multi",
    "options": [
      "Strategies and goals for the IR program.",
      "Metrics for measuring the incident response capacity.",
      "Technical standard operating procedures (SOPs) for firewall configuration.",
      "Clean OS images and application installation files."
    ],
    "correct": [
      0,
      1
    ],
    "selectCount": 2,
    "acceptedAnswers": []
  },
  {
    "id": 140,
    "category": "Security Assessment",
    "difficulty": "hard",
    "question": "A Security Test and Evaluation (ST&E) is an examination of protective measures performed during which stage of the network's life cycle?",
    "hint": "This test is conducted after the network is fully integrated and functioning in its production environment.",
    "explanation": "An ST&E is performed after the network is fully integrated and operational to uncover design, implementation, and operational flaws. While testing occurs during the 'Implementation' phase on specific parts of the network, the formal ST&E assesses the consistency between documentation and the live implementation. The distractors 'Planning' and 'Decommissioning' are incorrect as they do not involve a fully operational, integrated network. ST&E results help define mitigation activities and serve as a reference point for corrective actions. These tests should be repeated periodically or whenever significant changes are made to the system. The goal is to ensure that the protective measures are adequate to enforce the security policy in a real-world setting.",
    "type": "single",
    "options": [
      "Planning",
      "Implementation",
      "Operational",
      "Decommissioning"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 141,
    "category": "Security Assessment",
    "difficulty": "hard",
    "question": "Review the comparison of vulnerability scanning methodologies:\n\n| Feature | Credentialed Scan | Non-credentialed Scan |\n| :--- | :--- | :--- |\n| Access Level | Authorized with user/admin login | No authorized login (outsider view) |\n| Information Harvest | Detailed OS and internal app data | External services and open ports |\n| Accuracy | Fewer false positives/negatives | Higher risk of false positives/negatives |\n\nWhat is a primary advantage of a 'Credentialed' scan over a 'Non-credentialed' scan according to this comparison?",
    "hint": "Consider the perspective and accuracy of the scanner when it has internal access.",
    "explanation": "A credentialed scan provides significantly higher accuracy because it uses authorized credentials to see 'inside' the system, resulting in fewer false positives and negatives. The distractor 'outsider's point of view' is incorrect as that describes a non-credentialed scan. The claim that it is 'less invasive' is also incorrect; credentialed scans are more invasive as they access internal system details. The option regarding 'Layer 3 protocol scanning' is incorrect because credentialed scans provide deep application-layer visibility that a simple protocol scan would miss. Credentialed scans are essential for compliance auditing and finding misconfigurations that an external probe cannot identify. They provide a much more complete picture of the organization's vulnerability posture.",
    "type": "single",
    "options": [
      "It provides an outsider's point of view to simulate an external hacker.",
      "It returns significantly fewer false positives and false negatives.",
      "It is less invasive and unlikely to cause system instability.",
      "It relies solely on Layer 3 protocol scanning without application knowledge."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 142,
    "category": "Security Assessment",
    "difficulty": "hard",
    "question": "Identify the low-level diagnostic utility used for network mapping, OS fingerprinting, and service identification, which can also use decoy hosts to mask the true source of a scan.",
    "hint": "This tool is available in both a console version and a graphical version called Zenmap.",
    "explanation": "Nmap (Network Mapper) is a versatile tool used for security auditing and network discovery. It can perform TCP/UDP port scanning, identify remote operating systems (OS fingerprinting), and detect services. A unique feature for penetration testing is its ability to use decoy hosts on the same LAN to mask the true source of the scan, making it harder for an IPS to detect. The distractor 'netstat' is incorrect as it only shows active connections on the local host, not remote mapping. 'SuperScan' is a similar tool but is Windows-specific and lacks some of Nmap's stealth and decoy features. Nmap is a staple tool for both network administrators and malicious actors during the reconnaissance phase of an attack.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "nmap",
      "Network Mapper",
      "Zenmap"
    ]
  },
  {
    "id": 143,
    "category": "Security Operations",
    "difficulty": "hard",
    "question": "How do Security Information and Event Management (SIEM) systems differ from Security Orchestration, Automation, and Response (SOAR) platforms?",
    "hint": "One focuses on log aggregation and correlation, while the other focuses on the automation of the response itself.",
    "explanation": "SIEM systems excel at aggregating log data from sources like firewalls and servers, correlating that data to identify deviations from the norm. SOAR platforms go a step further by using orchestration to automate the response to those events, often using 'playbooks' to handle low-level threats without human intervention. The distractor 'SIEM is designed for playbooks' is incorrect as playbooks are a core feature of SOAR. The statement about SIEM cost-effectiveness is true (millions of events), but the distractor mistakenly applies that constraint to SOAR. Organizations can integrate SOAR into their SIEM to move from simple identification to rapid, automated mitigation. SIEM focuses on the 'what and why,' while SOAR focuses on the 'how' of the response.",
    "type": "multi",
    "options": [
      "SIEM aggregates and correlates log data from disparate systems to identify threats.",
      "SOAR enables automatic response to low-level events without human intervention.",
      "SIEM is designed specifically for responding to zero-day threats via playbooks.",
      "SOAR is only cost-effective for organizations with millions of events per day."
    ],
    "correct": [
      0,
      1
    ],
    "selectCount": 2,
    "acceptedAnswers": []
  },
  {
    "id": 144,
    "category": "Security Assessment",
    "difficulty": "hard",
    "question": "Which command-line utility is used to display all the ports that a computer is listening on and can be used to determine active TCP connections?",
    "hint": "This tool is used to troubleshoot NetBIOS name resolution and verify active network sessions.",
    "explanation": "Netstat is a command-line utility that displays all active TCP connections and the ports on which the computer is listening. It is an essential tool for security analysts to identify unauthorized connections, such as malware 'beaconing' to a command and control server. The distractor 'ipconfig' is incorrect as it only displays TCP/IP configuration settings like IP and subnet mask. 'Nmap' is also incorrect because it is used to scan remote hosts, whereas netstat examines the local machine's network state. It helps analysts verify that only intended services are exposed. Netstat is a primary tool for both troubleshooting network issues and identifying intrusion attempts at the host level.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "netstat",
      "netstat -a",
      "netstat -n"
    ]
  },
  {
    "id": 145,
    "category": "Threat Intelligence",
    "difficulty": "hard",
    "question": "In the context of Threat Intelligence standards, which component acts as the application layer protocol designed to allow the communication of intelligence data over HTTPS?",
    "hint": "This is the 'transport' mechanism, whereas STIX is the 'language' used.",
    "explanation": "Trusted Automated Exchange of Indicator Information (TAXII) is the application layer protocol specifically designed to communicate Cyber Threat Intelligence (CTI) over HTTPS. The distractor 'STIX' is incorrect because it is the language used to describe the threat information, not the transport protocol. 'CybOX' is incorrect as it is a set of standardized schemas for characterizing events, which has been incorporated into STIX. 'CVE' is a dictionary of common names for known vulnerabilities, not a communication protocol. TAXII supports STIX by providing a machine-readable way to exchange data between organizations in an automated fashion. This automation is critical for real-time global threat sharing.",
    "type": "single",
    "options": [
      "STIX",
      "TAXII",
      "CybOX",
      "CVE"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 146,
    "category": "Security Assessment",
    "difficulty": "hard",
    "question": "Which type of security assessment involves simulating an attacker's methods to attempt to gain unauthorized access to a network with the organization's explicit permission?",
    "hint": "This proactive test goes beyond identifying problems to actually attempting to exploit them.",
    "explanation": "Penetration testing simulates real-world attack methods to exploit vulnerabilities and determine the feasibility of an attack. Unlike 'Vulnerability Scanning', which only identifies potential weaknesses, pen testing actually attempts to bypass security controls. 'Compliance Auditing' is a review of adherence to policies and standards, not a simulated attack. 'Integrity Checking' focuses on detecting changes in the file system, typically using hashes. Pen testing is a technique used in ethical hacking to find and fix flaws before malicious actors can exploit them. It provides a realistic view of an organization's security posture and its ability to withstand an intrusion.",
    "type": "single",
    "options": [
      "Vulnerability Scanning",
      "Penetration Testing",
      "Compliance Auditing",
      "Integrity Checking"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 147,
    "category": "Security Assessment",
    "difficulty": "hard",
    "question": "A cybersecurity firm is hired to conduct a 'White Box' penetration test. What are the characteristics of this assessment compared to a 'Black Box' test?",
    "hint": "Consider the level of knowledge the tester has about the target system's inner workings.",
    "explanation": "White Box testing is performed by a specialist with full knowledge of the system, emulating an insider threat or an attacker who has completed extensive reconnaissance. The distractor 'no knowledge/regular user' is incorrect because that describes a Black Box test. The claim that it is 'least time-consuming/expensive' is also incorrect; White Box testing is the most expensive and time-consuming due to the depth of analysis required. Gray Box testing is the middle ground where the tester has partial knowledge. White Box assessments are extremely thorough and can uncover vulnerabilities that are hidden from external observation alone. They are typically used for high-security systems where insider risk is a major concern.",
    "type": "multi",
    "options": [
      "The specialist has complete knowledge of how the system works.",
      "It emulates a malicious attack by an insider or a highly informed adversary.",
      "The specialist has no knowledge of the system and acts as a regular user.",
      "It is the least time-consuming and least expensive type of test."
    ],
    "correct": [
      0,
      1
    ],
    "selectCount": 2,
    "acceptedAnswers": []
  },
  {
    "id": 148,
    "category": "Threat Intelligence",
    "difficulty": "hard",
    "question": "Which free service provided by the US Department of Homeland Security (DHS) facilitates the real-time exchange of cyber threat indicators between the government and the private sector?",
    "hint": "This service creates an ecosystem for sharing malicious IP addresses and phishing data.",
    "explanation": "Automated Indicator Sharing (AIS) is a free DHS service that enables the real-time exchange of threat indicators, such as malicious IPs and phishing sender addresses, between the U.S. government and private sector participants. The distractor 'Cisco Talos' is a commercial threat intelligence group, not a government-run free service. 'MITRE ATT&CK' is a behavioral framework, not a real-time exchange platform. 'FireEye Helix' is a commercial security operations platform. AIS creates an ecosystem where, as soon as a threat is identified by one member, it is shared with the entire community. This automated global sharing is a cornerstone of 'defense-in-depth' strategies. It allows organizations to proactively protect themselves from emerging threats identified elsewhere.",
    "type": "single",
    "options": [
      "Cisco Talos",
      "Automated Indicator Sharing (AIS)",
      "MITRE ATT&CK",
      "FireEye Helix"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 149,
    "category": "Security Assessment",
    "difficulty": "hard",
    "question": "An analyst uses a tool to intercept and log network traffic to identify bandwidth issues and detect unauthorized eavesdropping strings like passwords. Which category of tool is being used?",
    "hint": "This tool 'sniffs' the network traffic as it passes through the network interface.",
    "explanation": "Packet analyzers (or packet sniffers) intercept and log network traffic, allowing analysts to troubleshoot issues or detect intrusion attempts. Popular examples include Wireshark and tcpdump. The distractor 'Vulnerability Scanner' is incorrect because it probes for weaknesses rather than logging active traffic. 'Honeypot' is incorrect as it is a decoy system designed to attract attackers, and 'Integrity Checker' is used to detect file system changes. Sniffing can be used for both legitimate network management and illegitimate eavesdropping on unencrypted traffic. Physical security is essential to prevent unauthorized sniffers from being introduced into a sensitive network environment.",
    "type": "single",
    "options": [
      "Packet Analyzer",
      "Vulnerability Scanner",
      "Honeypot",
      "Integrity Checker"
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 150,
    "category": "Threat Intelligence",
    "difficulty": "hard",
    "question": "Which of the following data types are primary components centralized by a Threat Intelligence Platform (TIP) to assist cybersecurity personnel?",
    "hint": "TIPs aggregate overwhelming volumes of data into a usable format for analysis and response.",
    "explanation": "A TIP centralizes three major data types: Indicators of Compromise (IOC), TTPs, and domain reputation info. The platform aggregates this data from numerous sources and formats to present it in a comprehensible format for analysts. The distractors 'Employee payroll records' and 'Physical facility logs' are incorrect because they are organizational and physical security data, not cyber threat intelligence. TIPs allow for faster decision-making by consolidating diverse intelligence streams into a single dashboard. Organizations can also share their own intrusion data via these platforms through automation. This collective intelligence is vital for keeping current with the constantly changing threat landscape.",
    "type": "multi",
    "options": [
      "Indicators of Compromise (IOC)",
      "Tactics, Techniques, and Procedures (TTP)",
      "Reputation information about internet domains",
      "Employee payroll and benefit records",
      "Physical facility access and temperature logs"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "selectCount": 3,
    "acceptedAnswers": []
  },
  {
    "id": 151,
    "category": "Threats & Vulnerabilities",
    "difficulty": "expert",
    "question": "Which specific component of the 'Attack Surface' is characterized by the exploitation of vulnerabilities in web, cloud, or host-based applications according to the SANS Institute?",
    "hint": "",
    "explanation": "The software attack surface specifically encompasses code-level vulnerabilities within the application layer, regardless of whether the environment is local or cloud-based. Strategically, this represents a critical ingress point because modern enterprise environments often rely on interconnected web services that bypass traditional network-layer filters. By targeting software vulnerabilities, attackers can manipulate the application's logic to gain unauthorized data access. Distinguishing this from the network surface is essential for lead evaluators to prioritize secure coding and application-level hardening. Failure to secure this surface often renders perimeter defenses moot.",
    "type": "single",
    "options": [
      "Network Attack Surface",
      "Software Attack Surface",
      "Human Attack Surface",
      "Physical Attack Surface"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 152,
    "category": "Threats & Vulnerabilities",
    "difficulty": "expert",
    "question": "Why is 'Wireless networking' classified as a unique threat domain compared to traditional wired local area networks?",
    "hint": "",
    "explanation": "Wireless networking fundamentally changes the security boundary by projecting signals through physical structures, effectively dissolving the 'perimeter.' This allows an attacker to probe the internal network from a parking lot or adjacent building without ever needing to bypass physical door locks. Strategically, this necessitates a move toward robust authentication frameworks like 802.1X and the assumption that the physical airwaves are an untrusted transport medium. In a mastery context, recognizing the 'borderless' nature of wireless is the prerequisite for zero-trust architecture. Other distractors fail to account for this critical architectural shift in authority and control.",
    "type": "single",
    "options": [
      "It uses higher voltage levels for data transmission.",
      "It extends the organizational boundary beyond physical walls, permitting remote exploitation.",
      "It is exempt from standard network encryption protocols like WPA3.",
      "It relies exclusively on Bluetooth-based authentication."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 153,
    "category": "Threats & Vulnerabilities",
    "difficulty": "expert",
    "question": "Critique the strategic risk of a current employee versus an external hacker regarding an organization's primary database.",
    "hint": "",
    "explanation": "Internal threats are strategically catastrophic because the individual already possesses the trust and credentials required to bypass perimeter security. Current employees or contract partners understand where high-value 'personnel records' and 'intellectual property' are stored, allowing them to perform targeted sabotage or theft. Unlike an external attacker who must perform extensive reconnaissance to map the environment, the internal actor is already operational within the 'authorized' zone. This highlights the necessity of internal controls like Behavioral Analytics and the Principle of Least Privilege. External attackers are significant, but they start from a position of relative ignorance compared to an insider.",
    "type": "single",
    "options": [
      "External hackers are more dangerous as they lack legal accountability.",
      "Employees are more dangerous due to legitimate access and knowledge of internal data structures.",
      "Both pose identical risks as they both utilize the same automated exploit kits.",
      "Amateur hackers pose the highest risk because their attacks are unpredictable."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 154,
    "category": "Threats & Vulnerabilities",
    "difficulty": "expert",
    "question": "In the taxonomy of cybersecurity threats, a 'firewall misconfiguration' is categorized as which of the following?",
    "hint": "",
    "explanation": "Firewall misconfigurations are classic examples of human error where administrative oversight creates an unintended vulnerability. While the firewall itself is a technical device, the threat arises from the person responsible for its rule-set, not a code bug or malicious actor. Strategically, this emphasizes that the most advanced hardware can be rendered useless by poor training or lack of configuration audits. Evaluators must recognize that 'human error' often creates the opportunities that 'external threats' later exploit. Distinguishing between a tech failure and a configuration error is vital for remediation strategy.",
    "type": "single",
    "options": [
      "Software Attack",
      "Sabotage",
      "Human Error",
      "Utility Interruption"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 155,
    "category": "Threats & Vulnerabilities",
    "difficulty": "expert",
    "question": "Which external threat actor is most likely to prioritize the promotion of a social or political message over financial gain?",
    "hint": "",
    "explanation": "Hacktivists leverage cyber capabilities specifically to advance a cause, often targeting organizations they deem ethically or politically opposed to their agenda. This differs from Black Hats, who are typically profit-driven, and State-sponsored actors, who focus on long-term national espionage. Strategically, identifying the actor type informs the likely attack vector—hacktivists often favor highly visible methods like website defacement to gain media attention. Understanding these motivations allows an organization to perform more accurate threat modeling based on its public profile. Amateur attackers typically lack the coordination and thematic focus of hacktivist groups.",
    "type": "single",
    "options": [
      "Black Hat Hackers",
      "State-sponsored attackers",
      "Hacktivists",
      "Amateur attackers"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 156,
    "category": "Threats & Vulnerabilities",
    "difficulty": "expert",
    "question": "Which of the following would be classified strictly as a 'Utility Interruption' threat affecting system availability?",
    "hint": "",
    "explanation": "Utility interruptions refer to failures in the supporting infrastructure such as power, water, or HVAC systems. The source explicitly identifies water damage from a sprinkler failure as a utility threat, distinct from natural disasters like floods or internal hardware failures like drive crashes. Strategically, this necessitates environmental hardening such as dry-pipe systems and redundant power. From a technical evaluator's perspective, the 'Availability' pillar of the CIA triad can be compromised just as easily by a pipe burst as by a DDoS attack. Addressing these 'physical' utility threats is a prerequisite for holistic security planning.",
    "type": "single",
    "options": [
      "Water damage resulting from sprinkler failure",
      "Hard drive crash on a primary file server",
      "Severe flood damaging the entire data center",
      "Inadvertent data entry error by an administrator"
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 157,
    "category": "Threats & Vulnerabilities",
    "difficulty": "expert",
    "question": "A rogue user gains unauthorized access to an internal wireless network. In which specific domain does this security incident primarily reside?",
    "hint": "",
    "explanation": "The source context lists 'Rogue users gain unauthorized access to wireless networks' as a specific threat to the LAN domain. While it involves a 'user,' the vulnerability is within the local network infrastructure and its ability to distinguish authorized from unauthorized connections. Strategically, once a rogue user is on the LAN, they can move laterally to perform port scanning and probe internal servers. This highlights the risk of over-trusting the internal network and the need for Network Admission Control (NAC). It is a network-layer breach rather than a remote access or software-level exploit.",
    "type": "single",
    "options": [
      "User Domain",
      "Local Area Network (LAN) Domain",
      "Remote Access Domain",
      "Software Domain"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 158,
    "category": "Threats & Vulnerabilities",
    "difficulty": "expert",
    "question": "Identify an example of an intentional internal threat that directly targets an organization's primary data assets.",
    "hint": "",
    "explanation": "Intentional internal threats involve 'malice aforethought' by individuals who possess or formerly possessed trusted status. The use of retained credentials by a former employee to compromise a database represents a failure in the offboarding and identity management lifecycle. Strategically, this is more dangerous than accidental errors because the attacker has specific knowledge of where sensitive data resides. This necessitates a proactive approach to credential revocation and internal auditing. Accidental connections or downloads are categorized as human error or lack of awareness, not intentional sabotage.",
    "type": "single",
    "options": [
      "An employee accidentally connecting an infected flash drive.",
      "A former employee using retained credentials to compromise the database.",
      "A user downloading unapproved software that contains a logic bug.",
      "A contractor misconfiguring a firewall due to lack of policy awareness."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 159,
    "category": "Threats & Vulnerabilities",
    "difficulty": "expert",
    "question": "Which physical threat involves unauthorized entry to critical infrastructure points like wiring closets or data centers?",
    "hint": "",
    "explanation": "Unauthorized physical access to wiring closets or data centers allows an attacker to bypass logical security controls by directly interacting with the hardware. An attacker with physical access can plant network sniffers, perform hard resets, or steal physical media. Strategically, this underscores the principle that digital security is only as effective as the physical security protecting the equipment. Lead technical evaluators must ensure that 'telecommunication rooms remain locked' as a baseline requirement. Logical attacks like probing or VLAN hopping are network-based, but physical access provides the most absolute control over a system.",
    "type": "single",
    "options": [
      "Unauthorized physical access",
      "Exploits of data in transit",
      "Unauthorized network probing",
      "VLAN hopping attacks"
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 160,
    "category": "Threats & Vulnerabilities",
    "difficulty": "expert",
    "question": "Identify the 'weakest link' in information security systems according to the provided lectures.",
    "hint": "",
    "explanation": "Users are consistently identified as the weakest link because they are susceptible to social engineering, deception, and simple negligence. No matter how robust the firewall or encryption, a user can inadvertently grant access to an attacker by clicking a malicious link or failing to follow policy. Strategically, this makes the 'Human Attack Surface' the most difficult to secure with purely technical controls. Evaluators prioritize security awareness training to transform this liability into a defensive asset. Without addressing the human factor, an organization's security posture remains fundamentally flawed.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "Users",
      "Human Domain",
      "People",
      "The User"
    ]
  },
  {
    "id": 161,
    "category": "Threats & Vulnerabilities",
    "difficulty": "expert",
    "question": "Provide two examples of 'authorized' entities that are categorized as potential internal threats.",
    "hint": "",
    "explanation": "Internal threats encompass any individual granted trust, including employees, contract staff, and trusted partners. These entities have legitimate reasons to access portions of the network, but this access can be abused either accidentally (through infected media) or intentionally. Strategically, this means third-party risk management is a core component of system protection. An organization must monitor the behavior of everyone inside the 'trust zone,' not just full-time staff. Recognizing the breadth of 'insiders' is critical for implementing effective data loss prevention (DLP).",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "Employees and contract staff",
      "Employees and trusted partners",
      "Staff and contractors",
      "Contract partners and employees"
    ]
  },
  {
    "id": 162,
    "category": "Threats & Vulnerabilities",
    "difficulty": "expert",
    "question": "What is the primary strategic impact of a compromise of an organization's social media accounts?",
    "hint": "",
    "explanation": "Compromised social media accounts are primarily a vehicle for deception, allowing attackers to trick customers or employees while damaging the organization's public reputation. This threat exploits the trust established between the brand and its audience to distribute malware or spread misinformation. Strategically, this falls under the 'Human' or 'Organization' attack surface rather than the network-layer infrastructure. While it may not lead directly to a database breach, it serves as a powerful precursor to more sophisticated social engineering attacks. Maintaining account integrity via MFA is the primary defensive posture here.",
    "type": "single",
    "options": [
      "Loss of data in transit through LAN infrastructure.",
      "Deception of victims and reputational damage.",
      "Direct hardware failure of primary data servers.",
      "Reduction in electricity utility performance."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 163,
    "category": "System Hardening",
    "difficulty": "expert",
    "question": "What is the strategic purpose of a 'Baseline' in operating system security?",
    "hint": "",
    "explanation": "A baseline acts as a known-good configuration and performance standard for a system. Without a baseline, an administrator cannot distinguish between normal operational variance and a security incident or configuration drift. Strategically, baselining enables systematic hardening by allowing administrators to identify and remove deviations that could be exploited. It is the foundation of change management and security auditing in a mastery-level environment. It is not an encryption tool itself, though encryption settings would be included within the baseline definition.",
    "type": "single",
    "options": [
      "To automate the removal of all third-party software applications.",
      "To provide a standard of performance and configuration to identify vulnerabilities.",
      "To ensure the system only connects to the organization's VPN.",
      "To encrypt files using the Windows EFS feature by default."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 164,
    "category": "System Hardening",
    "difficulty": "expert",
    "question": "In a Windows environment, which component serves as the secure vault for encryption keys and requires activation in the BIOS to enable BitLocker FDE?",
    "hint": "",
    "explanation": "The Trusted Platform Module (TPM) is a specialized hardware chip on the motherboard that stores encryption keys, digital certificates, and passwords. Strategically, the TPM binds the encryption to the hardware, preventing a drive from being decrypted if it is physically moved to another machine. While UEFI is the modern interface used to trigger the boot process, the TPM is the actual security vault. AES is the algorithm used, and the Secure Boot ROM is for code integrity. Understanding the distinction between the 'trigger' (UEFI) and the 'vault' (TPM) is a mastery-level requirement.",
    "type": "single",
    "options": [
      "Unified Extensible Firmware Interface (UEFI)",
      "Advanced Encryption Standard (AES) Engine",
      "Trusted Platform Module (TPM)",
      "Secure Boot ROM"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 165,
    "category": "System Hardening",
    "difficulty": "expert",
    "question": "Analyze the following comparison regarding patch management methodologies:\n\n| Feature | Traditional Online Update | Automated Patch Service |\n|---|---|---|\n| Control Level | Minimal; Vendor-driven | High; Admin-driven |\n| Network Traffic | High; Each PC downloads | Low; Local server distribution |\n| Compliance | User-dependent | Enforced; No circumvention |\n\nBased on the source context, what is a critical administrative benefit of the Automated Patch Service?",
    "hint": "",
    "explanation": "The primary strategic advantage of an automated patch service is the enforcement of a consistent security posture across all endpoints. By removing the user's ability to 'skip' or 'delay' updates, the administrator ensures that known vulnerabilities are closed immediately. Traditional updates rely on user cooperation and individual device connectivity, which creates gaps in the defense. Centrally managed services also allow for reporting on update status for each system, providing visibility into the organizational risk. This proactive approach is essential for preventing ransomware that exploits unpatched vulnerabilities.",
    "type": "single",
    "options": [
      "It allows users to select which security patches they find most useful.",
      "It ensures that users cannot disable or circumvent critical updates.",
      "It eliminates the need for testing patches before deployment.",
      "It only updates third-party applications like Chrome and Java."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 166,
    "category": "System Hardening",
    "difficulty": "expert",
    "question": "Contrast 'Secure Boot' and 'Measured Boot' in terms of their role in boot integrity.",
    "hint": "",
    "explanation": "Secure Boot is a fundamental standard that ensures a device boots using only software trusted by the manufacturer (OEM). Measured Boot extends this by recording the boot process and providing a deeper, cryptographic validation of each step, often utilizing the TPM to ensure no tampering occurred. Strategically, this trust chain is vital because a compromise at the boot level renders all higher-level OS security controls (like firewalls) unreliable. Secure Boot provides the baseline 'permission' to run; Measured Boot provides the 'proof' of integrity. Both are hardware-rooted through the motherboard's firmware.",
    "type": "single",
    "options": [
      "Secure Boot uses a BIOS password, while Measured Boot uses a hardware cage.",
      "Secure Boot ensures only trusted software is used; Measured Boot provides even stronger validation.",
      "Secure Boot is specific to Linux, while Measured Boot is specific to Apple hardware.",
      "There is no difference; they are synonymous terms for firmware encryption."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 167,
    "category": "System Hardening",
    "difficulty": "expert",
    "question": "Which Apple security feature ensures that only authentic, Apple-notarized software can be installed on a macOS device?",
    "hint": "",
    "explanation": "Gatekeeper is the macOS technology that enforces software authenticity by checking for digital signatures and Apple notarization. Strategically, this significantly reduces the 'Software Attack Surface' by preventing users from accidentally installing malware masquerading as legitimate applications. XProtect is Apple's signature-based scanner, and FileVault handles data encryption. Gatekeeper serves as the primary preventative control during the installation phase. For technical evaluators, this 'walled garden' approach is a key differentiator in endpoint protection strategy.",
    "type": "single",
    "options": [
      "XProtect",
      "FileVault",
      "Gatekeeper",
      "Find My Mac"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 168,
    "category": "System Hardening",
    "difficulty": "expert",
    "question": "In the context of Windows security, how does 'BitLocker To Go' handle hardware-based requirements differently than standard BitLocker?",
    "hint": "",
    "explanation": "BitLocker To Go is optimized for portable, removable media like USB flash drives that lack integrated security hardware. Because these drives move between devices, they cannot be bound to a specific motherboard's TPM chip, so they rely on a password-based decryption mechanism. Strategically, this allows an organization to maintain Data Loss Prevention (DLP) standards for data-in-transit on physical media. Standard BitLocker, which protects the system drive, typically leverages the TPM for a hardware-rooted 'lock' to the specific host. This distinction is critical for administrators managing mobile data security.",
    "type": "single",
    "options": [
      "It requires a dedicated AES engine not found on home PCs.",
      "It does not use a TPM chip, instead requiring a password for decryption.",
      "It can only be used on devices that have established a baseline.",
      "It requires a Faraday cage to prevent signal interception during transport."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 169,
    "category": "System Hardening",
    "difficulty": "expert",
    "question": "Which specific hardware component in Apple systems is dedicated to the cryptographic workload of encrypting and decrypting data?",
    "hint": "",
    "explanation": "Apple platforms utilize a dedicated AES encryption engine to handle the high-speed processing required for FileVault and Data Protection. Strategically, offloading these tasks from the main CPU ensures that full disk encryption does not degrade the user experience, making security 'seamless' and more likely to remain enabled. Hardware-based encryption also keeps the keys in a more segregated environment, isolated from the general-purpose OS where malware resides. This isolation is a core principle of advanced endpoint hardening. The Secure Boot ROM and Biometric processor handle different security domains (integrity and authentication).",
    "type": "single",
    "options": [
      "Secure Boot ROM",
      "Dedicated AES encryption engine",
      "Security-focused CPU",
      "Biometric data processor"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 170,
    "category": "System Hardening",
    "difficulty": "expert",
    "question": "What is the primary role of the 'iptables' application for a Linux system administrator?",
    "hint": "",
    "explanation": "iptables is the standard utility used to interact with the Netfilter firewall framework within the Linux kernel. It allows administrators to define precise rules for how packets are handled (filtered, NATed, or dropped) based on port, protocol, and IP. Strategically, it is the fundamental tool for host-based network hardening in Linux environments. While being superseded by nftables, its logic remains the baseline for understanding Linux network defense. It is not an integrity tool or a sandbox; its focus is strictly on network traffic control.",
    "type": "single",
    "options": [
      "To provide rule-based access control and logging for file access.",
      "To configure network access rules as part of the Netfilter modules.",
      "To execute suspicious code in a virtual machine environment.",
      "To manage the Secure Boot keys within the Linux kernel."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 171,
    "category": "System Hardening",
    "difficulty": "expert",
    "question": "Why is the 'removal of unnecessary programs and services' considered a critical step in operating system hardening?",
    "hint": "",
    "explanation": "Every service or application running on a host represents a potential vulnerability or 'door' that an attacker can knock on. By stripping the OS down to only the mission-critical components, the administrator minimizes the number of potential exploit targets. Strategically, this adheres to the 'Principle of Least Privilege' at a system-wide level. A smaller software footprint is also easier to patch and monitor, reducing the overall administrative burden. Hardening is about proactive risk reduction, not storage management or encryption performance.",
    "type": "single",
    "options": [
      "It increases the storage capacity for forensic log files.",
      "It reduces the attack surface by eliminating potential entry points.",
      "It allows the system to bypass the need for an automated patch service.",
      "It ensures that BitLocker can encrypt the hard drive more efficiently."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 172,
    "category": "System Hardening",
    "difficulty": "expert",
    "question": "Which physical security technology uses integrated circuits and antennas to track assets within an organization?",
    "hint": "",
    "explanation": "RFID systems utilize radio waves to identify and track objects equipped with small tags containing an integrated circuit and antenna. Strategically, RFID is used for asset management, allowing an organization to prevent the physical theft of hardware by alerting security when an item crosses a boundary. It provides a terrestrial layer of protection that digital tools cannot. Cipher locks and deadbolts are access controls (preventing entry), whereas RFID is a tracking control (detecting movement). Understanding both is essential for a holistic 'Defense in Depth' strategy.",
    "type": "single",
    "options": [
      "Cipher locks",
      "Faraday cages",
      "Radio Frequency Identification (RFID)",
      "Deadbolt locks"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 173,
    "category": "System Hardening",
    "difficulty": "expert",
    "question": "What is the strategic value of a 'Faraday cage' (security cage) in high-security data centers?",
    "hint": "",
    "explanation": "Faraday cages are designed to shield sensitive electronic equipment from external electromagnetic interference and to prevent internal signals from leaking out (TEMPEST protection). Strategically, this is used to prevent sophisticated eavesdropping where attackers attempt to 'listen' to the radio frequency emissions of hardware to steal data. It represents the highest tier of physical hardening for equipment rooms. It does not provide biometric or cipher-based access control; it is purely an electromagnetic barrier. This level of hardening is common in government and top-tier corporate facilities.",
    "type": "single",
    "options": [
      "To prevent unauthorized people from physically touching the server hardware.",
      "To block electromagnetic fields and prevent signal interception.",
      "To provide a sequence-based entry system for telecommunication rooms.",
      "To track the location of mobile devices using radio waves."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 174,
    "category": "Network Defense",
    "difficulty": "expert",
    "question": "How does a 'Next-Generation Firewall' (NGFW) differ from a traditional network-based firewall?",
    "hint": "",
    "explanation": "NGFWs are integrated security platforms that go beyond simple port and protocol filtering. They incorporate features like deep packet inspection, application awareness, and integrated intrusion prevention (IPS). Strategically, this allows for more granular control, such as blocking specific sub-features of an application while allowing the application itself. Traditional firewalls lack this 'contextual' awareness, making them less effective against modern, port-hopping malware. NGFWs are a critical component of the 'borderless network' security architecture.",
    "type": "single",
    "options": [
      "It runs only on mobile endpoints and ignores network traffic.",
      "It combines traditional filtering with other advanced network-device-filtering functions.",
      "It relies exclusively on signature-based detection for all web traffic.",
      "It is used primarily to manage electrical power utilities."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 175,
    "category": "Network Defense",
    "difficulty": "expert",
    "question": "Consider the following comparison of host-based security solutions:\n\n| Solution | Detection Basis | Strategic Action |\n|---|---|---|\n| HIDS | Files/System Calls | Monitor and Report |\n| HIPS | Known Attacks/Anomalies | Monitor and Prevent |\n| EDR | Behavioral Analytics | Continuous Monitor / Respond |\n\nAccording to the source, which tool is specifically designed for 'continuous' monitoring and automated response to endpoint threats?",
    "hint": "",
    "explanation": "EDR is the most comprehensive of the listed tools because it provides constant data collection and behavioral analysis rather than just searching for specific 'matches' or 'events.' This 'continuous' nature allows it to detect sophisticated threats that move slowly or use legitimate tools (fileless attacks). Strategically, EDR's ability to 'Respond' (e.g., isolate a host) is what separates it from HIDS, which is largely reactive/reporting. HIPS is focused on prevention but often lacks the deep forensic telemetry provided by EDR. Evaluators must understand these tiers of endpoint protection to recommend appropriate risk mitigations.",
    "type": "single",
    "options": [
      "Host-intrusion detection system (HIDS)",
      "Host-intrusion prevention system (HIPS)",
      "Endpoint detection and response (EDR)",
      "Host-based Firewall"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 176,
    "category": "Network Defense",
    "difficulty": "expert",
    "question": "Which detection approach used by antimalware programs focuses on identifying general features shared by malware families rather than specific file hashes?",
    "hint": "",
    "explanation": "Heuristics-based detection looks for patterns or traits common to malicious software, allowing it to identify 'new' or modified malware that doesn't have a known signature yet. Strategically, this is vital for defending against zero-day threats where a signature has not yet been distributed. Signature-based detection is highly accurate for known threats but fails against any alteration of the file. Behavior-based detection monitors what the file does at runtime, while heuristics analyzes what the file contains. Evaluators use a combination of these approaches to create a layered defense.",
    "type": "single",
    "options": [
      "Signature-based",
      "Heuristics-based",
      "Behavior-based",
      "Policy-based"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 177,
    "category": "Network Defense",
    "difficulty": "expert",
    "question": "Why is signature-based detection increasingly insufficient for modern endpoint protection?",
    "hint": "",
    "explanation": "The source explicitly notes that many common types of malware change their features in less than 24 hours. This rapid evolution means that signature databases are always 'behind' the attackers. Strategically, this shift necessitates the use of behavior-based detection and EDR, which focus on the actions of the malware rather than its static appearance. If an attacker changes a single bit of code, the signature changes, but the behavior (e.g., encrypting the drive) remains the same. This insight is fundamental for senior technical evaluators assessing 'next-gen' tools.",
    "type": "single",
    "options": [
      "Signatures take up too much memory on the motherboard's TPM chip.",
      "Malware can change its features in less than 24 hours to evade detection.",
      "Signature databases cannot be updated in automated patch services.",
      "Signatures only work on Windows and cannot be used on macOS or Linux."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 178,
    "category": "Network Defense",
    "difficulty": "expert",
    "question": "The primary strategic function of a 'Data Loss Prevention' (DLP) tool is to:",
    "hint": "",
    "explanation": "DLP is a data-centric security control that provides a centralized way to monitor and protect sensitive information (intellectual property, financial data) regardless of its location. Strategically, DLP prevents both accidental data leaks (like an employee emailing a spreadsheet to the wrong person) and intentional theft. While firewalls protect the perimeter, DLP protects the high-value assets inside. It can block the transfer of files to unauthorized cloud storage or removable media. Web filtering is handled by WSA, and physical theft by RFID; DLP remains the 'data watchdog'.",
    "type": "single",
    "options": [
      "Prevent hardware theft using RFID tags and antennas.",
      "Ensure sensitive data is not lost, misused, or accessed by unauthorized users.",
      "Filter malicious web traffic at the organizational gateway.",
      "Monitor the BIOS boot process for code integrity violations."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 179,
    "category": "Network Defense",
    "difficulty": "expert",
    "question": "Which network appliance is designed to filter SPAM and malicious attachments before they ever reach the internal email server or endpoint?",
    "hint": "",
    "explanation": "The ESA (Email Security Appliance) acts as a gateway specifically for email traffic, scrubbing it for known malicious links, SPAM, and infected attachments. Strategically, this reduces the attack surface by preventing the most common delivery vector for malware from ever reaching the end-user. This 'pre-endpoint' filtering is more efficient than relying solely on host-based antivirus. WSA handles web-based threats, and AMP provides broad malware analysis. The ESA is a specialized tool for the email threat domain.",
    "type": "single",
    "options": [
      "Web Security Appliance (WSA)",
      "Email Security Appliance (ESA)",
      "Advanced Malware Protection (AMP)",
      "Next-Generation IPS"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 180,
    "category": "Network Defense",
    "difficulty": "expert",
    "question": "Which security solution enforces 'health' and 'compliance' checks before a device is permitted to connect to the network?",
    "hint": "",
    "explanation": "NAC (Network Admission Control) is the gatekeeper for the internal network, ensuring that only devices meeting specific security criteria (e.g., patched OS, active AV) are allowed to connect. Strategically, this prevents infected or non-compliant devices (BYOD) from contaminating the corporate LAN. While AAA handles authentication and authorization, NAC focuses on the device's security posture. This is a key component of 'Network-Based Malware Protection' in a borderless environment. IPS and NGFW monitor the traffic once the connection is established.",
    "type": "single",
    "options": [
      "Next-Generation Firewall (NGFW)",
      "Network Admission Control (NAC)",
      "Intrusion Prevention System (IPS)",
      "AAA Services Server"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 181,
    "category": "System Hardening",
    "difficulty": "expert",
    "question": "In the context of macOS, what is the role of the 'Malware Removal Tool' (MRT) compared to 'XProtect'?",
    "hint": "",
    "explanation": "MRT and XProtect form a layered defense on macOS. XProtect acts as the gatekeeper (prevention/detection), while the MRT is the 'cleaner' (remediation) that scans for and removes malware that might have already established a presence. Strategically, MRT provides a double-check by monitoring for infections at every system restart and user login. This ensures that even if a detection rule is added after an infection occurs, the tool will eventually find and remediate it. Evaluators see this as a comprehensive approach to the 'Detect' and 'Eradicate' phases of incident response.",
    "type": "single",
    "options": [
      "MRT is for Linux; XProtect is for macOS.",
      "MRT removes existing infections at restart/login; XProtect is signature-based detection.",
      "MRT encrypts the BIOS; XProtect encrypts the user files.",
      "There is no difference; they are redundant names for the same software."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 182,
    "category": "Network Defense",
    "difficulty": "expert",
    "question": "What is the strategic value of a 'Distributed Firewall' in an enterprise environment?",
    "hint": "",
    "explanation": "A distributed firewall allows an administrator to push a unified set of security rules to every host from a central console. Strategically, this eliminates 'security silos' and ensures that every device, whether mobile or desktop, adheres to the same organizational policy. Standalone host firewalls are difficult to manage at scale and prone to configuration drift. Distributed models provide the visibility and control needed for large-scale enterprise defense. It is an important layer of network security used alongside network-based firewalls.",
    "type": "single",
    "options": [
      "It eliminates the need for any network-based perimeter security.",
      "It combines host-based features with centralized management for consistent policy enforcement.",
      "It focuses exclusively on blocking RFID signals from leaving the building.",
      "It is the only tool capable of preventing utility interruptions like power outages."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 183,
    "category": "System Hardening",
    "difficulty": "expert",
    "question": "According to the lectures, what is the 'first program that runs' when you turn on a computer, and why is its integrity critical?",
    "hint": "",
    "explanation": "The BIOS (or UEFI) is the firmware bridge between the hardware and the OS. Strategically, if the BIOS is compromised, every security measure that loads afterward (kernel, AV, encryption) can be subverted or blinded. This makes the BIOS the 'Root of Trust' for the entire boot process. Protecting this layer with standards like Secure Boot is the foundation of hardware-rooted security. Attacks here are rare but devastating because they are often invisible to the operating system. The OS kernel and encryption tools load much later.",
    "type": "single",
    "options": [
      "The OS Kernel; it manages the software-hardware interface.",
      "The BIOS; it is the Root of Trust for the entire system.",
      "The BitLocker engine; it decrypts the hard drive.",
      "The XProtect agent; it scans the memory for boot-sector viruses."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 184,
    "category": "Network Defense",
    "difficulty": "expert",
    "question": "Differentiate between Anomaly-based and Policy-based operation in a HIDS context.",
    "hint": "",
    "explanation": "Anomaly-based detection relies on identifying 'weird' behavior (e.g., sudden bandwidth spikes or unusual protocol use) based on a previously established baseline. Policy-based detection focuses on administrative compliance, flagging or stopping actions that violate predefined organizational rules (e.g., unauthorized file server access). Strategically, using both allows an organization to catch both unknown attacks and 'authorized' users acting outside their bounds. Evaluators look for this dual-approach to ensure comprehensive host-level monitoring. Signature-based detection is a separate, proactive tier focused on known files.",
    "type": "single",
    "options": [
      "Anomaly-based looks for deviations from a baseline; Policy-based looks for rule violations.",
      "Anomaly-based is only for hardware; Policy-based is only for software.",
      "Anomaly-based uses Faraday cages; Policy-based uses deadbolt locks.",
      "Anomaly-based is proactive; Policy-based is strictly reactive."
    ],
    "correct": [
      0
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 185,
    "category": "Threats & Vulnerabilities",
    "difficulty": "expert",
    "question": "Analyze the following threat landscape statistics:\n\n| Threat Metric | Observation / Projection |\n|---|---|\n| Ransomware Attack Frequency | Every 11 seconds (2021) |\n| Annual Global Ransomware Cost | 6 Trillion (2021) |\n| Cyber-attacks per macOS device | 14.2 (2020) |\n\nWhat strategic conclusion should a technical evaluator draw from these trends?",
    "hint": "",
    "explanation": "The stats show a convergence of extreme frequency (every 11 seconds) and massive economic impact (6 Trillion). Strategically, this means security is no longer just an IT concern but a fundamental business survival issue. The rise in macOS attacks also proves that 'security by obscurity' is a dead concept—every platform is now a high-value target. Lead evaluators must advocate for automated defense systems (like EDR and AI-driven analytics) because human response times cannot keep up with an 11-second attack cycle. This data justifies the move toward zero-trust and proactive patch management.",
    "type": "single",
    "options": [
      "Malware is becoming less frequent as organizations move to the cloud.",
      "Cyber-risk is now a board-level economic threat requiring automated, high-speed defense.",
      "Apple devices remain inherently immune to modern network attacks.",
      "Spam is no longer a viable malware delivery mechanism as of 2021."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 186,
    "category": "System Hardening",
    "difficulty": "expert",
    "question": "What is 'Sandboxing' as used in modern application security?",
    "hint": "",
    "explanation": "Sandboxing provides an isolated 'test lab' where potentially malicious code can run without the risk of it escaping to the production network. Strategically, this allows security analysts to observe the malware's behavior (its 'features') to create new detection rules and signatures. It is the bridge between detecting a threat and understanding how to remediate it. Cuckoo Sandbox and ANY.RUN are primary examples of this technology. It is a critical analysis tool, not a physical barrier or encryption method. Mastery involves knowing how to trigger the malware's hidden functions within the sandbox.",
    "type": "single",
    "options": [
      "A physical cage used to shield devices from electromagnetic signals.",
      "A technique to execute and analyze suspicious files in a safe, isolated environment.",
      "A method of encrypting removable media to prevent data loss.",
      "A tracking system that uses radio waves to find stolen laptops."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 187,
    "category": "Network Defense",
    "difficulty": "expert",
    "question": "Which open-source HIDS solution utilizes a central manager server and agents to analyze alerts from various network devices over syslog?",
    "hint": "",
    "explanation": "OSSEC is a popular, free HIDS platform that uses a manager-agent architecture to monitor host systems and ingest logs from network infrastructure. Strategically, its ability to analyze syslog data from firewalls and routers makes it a powerful tool for centralizing security intelligence on a budget. Tripwire is focused more on file integrity, while Cisco AMP and AlienVault are commercial suites. OSSEC's open-source nature makes it a staple for instructional designers and technical labs. Evaluators value its high scalability and flexibility.",
    "type": "single",
    "options": [
      "Tripwire",
      "AlienVault USM",
      "Open Source HIDS SECurity (OSSEC)",
      "Cisco AMP"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 188,
    "category": "System Hardening",
    "difficulty": "expert",
    "question": "Why is 'interactive' sandboxing (e.g., ANY.RUN) superior to static code analysis for certain malware samples?",
    "hint": "",
    "explanation": "Modern malware often remains dormant or behaves differently if it detects it is being analyzed by an automated system; interactive sandboxing allows a human to 'play' the part of a user. By clicking buttons or entering dummy data, the analyst can trigger the malware's malicious payload, which might otherwise stay hidden. Strategically, this provides a much richer reporting functionality and a better understanding of 'user-facing' threats. Static analysis only looks at the unexecuted code, which attackers often obfuscate or encrypt. Interactive analysis provides the 'ground truth' of the malware's actions.",
    "type": "single",
    "options": [
      "It uses less CPU and memory on the host computer.",
      "It allows an analyst to interact with user-facing malware elements and capture screenshots.",
      "It is the only method for activating BitLocker in a Linux kernel.",
      "It does not require an internet connection to function."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 189,
    "category": "Digital Forensics",
    "difficulty": "expert",
    "question": "In the context of digital forensics, what is the primary purpose of 'hash verification'?",
    "hint": "",
    "explanation": "A cryptographic hash acts as a digital fingerprint for a file or a whole drive. Strategically, if even one bit of the evidence changes, the hash will be completely different, allowing investigators to prove in court that the evidence is in its original state. This protects the 'Integrity' pillar of the forensic process. Without hash verification, the entire digital investigation could be dismissed as being tampered with. It is a fundamental forensic requirement, not an encryption or tracking technology. Verification is performed at every stage of the 'Chain of Custody'.",
    "type": "single",
    "options": [
      "To encrypt a drive so it cannot be read by an attacker.",
      "To prove the integrity of evidence by ensuring it has not been altered.",
      "To track the physical movement of a laptop using RFID.",
      "To provide a cipher sequence for entering a data center."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 190,
    "category": "Threats & Vulnerabilities",
    "difficulty": "expert",
    "question": "Which component of the attack surface is exploited when an attacker uses a phishing email to trick a user into revealing credentials?",
    "hint": "",
    "explanation": "Phishing targets 'weaknesses in user behavior' rather than vulnerabilities in network protocols or software code. It leverages social engineering—emotions like fear, urgency, or curiosity—to bypass technical controls. Strategically, this is why training is the primary defense for the 'Human Attack Surface.' If the human fails, the attacker is handed legitimate credentials, making them an 'authorized' internal threat. This bypasses firewalls and encryption because the system believes the access is legitimate. Evaluators emphasize that technical security is incomplete without addressing human behavior.",
    "type": "single",
    "options": [
      "Network Attack Surface",
      "Software Attack Surface",
      "Human Attack Surface",
      "Physical Attack Surface"
    ],
    "correct": [
      2
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 191,
    "category": "Digital Forensics",
    "difficulty": "expert",
    "question": "What is the strategic role of a 'Write-blocker' in digital forensics?",
    "hint": "",
    "explanation": "A write-blocker is a hardware or software tool that permits read-only access to a storage device while physically/electrically preventing any 'write' commands from reaching the drive. Strategically, this ensures that the original evidence remains pristine and untainted by the investigator's OS or tools. Maintaining evidence integrity is the most important legal requirement in forensics. If a single byte is changed, the integrity hash will fail. It is a specialized forensic tool, not for general malware analysis or drive encryption. Evaluators ensure this tool is used at the very start of any collection effort.",
    "type": "single",
    "options": [
      "To prevent a hard drive from being stolen during an investigation.",
      "To prevent any data from being written to a suspect drive during the imaging process.",
      "To block malicious scripts from executing within a sandbox.",
      "To encrypt removable media using BitLocker To Go."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 192,
    "category": "Network Defense",
    "difficulty": "expert",
    "question": "Which security appliance is specifically used for 'blocklisting' dangerous websites to prevent internal hosts from reaching them?",
    "hint": "",
    "explanation": "The WSA (Web Security Appliance) is the gatekeeper for web traffic, using blocklists and allow-lists to control which sites users can visit. Strategically, this prevents internal hosts from communicating with 'Command and Control' (C2) servers or accidentally visiting malware-hosting sites. These blocklists are often updated in real-time by global security services. ESA focuses on email, and AMP on file-based malware. The WSA is a dedicated appliance for the web-threat domain. Lead evaluators recommend its use to significantly reduce the organizational attack surface.",
    "type": "single",
    "options": [
      "Email Security Appliance (ESA)",
      "Web Security Appliance (WSA)",
      "Advanced Malware Protection (AMP)",
      "Host-intrusion Detection System (HIDS)"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 193,
    "category": "System Hardening",
    "difficulty": "expert",
    "question": "How does Apple's 'XProtect' technology alert a user if it detects malware on their system?",
    "hint": "",
    "explanation": "XProtect is designed to be transparent and user-facing; when it identifies a file matching a known malware signature, it warns the user and offers a remediation path (deletion). Strategically, this empowers the end-user to take immediate action against a threat. While not as invisible as an enterprise EDR, it provides a crucial layer of base-level protection for all macOS devices. It does not perform automated encryption or system shutdowns. Mastery involves understanding that XProtect is the first line of defense before MRT or Gatekeeper come into play. It is Apple's signature-based 'watchdog'.",
    "type": "single",
    "options": [
      "It automatically encrypts the drive using FileVault.",
      "It displays a popup alert and provides the option to remove the file.",
      "It sends a syslog message to a central OSSEC server.",
      "It shuts down the computer and activates the Secure Boot ROM."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 194,
    "category": "System Hardening",
    "difficulty": "expert",
    "question": "In the context of 'System-Based Sandboxing,' which tool is explicitly cited as a 'popular free malware analysis system'?",
    "hint": "",
    "explanation": "Cuckoo Sandbox is the industry standard for open-source automated malware analysis, allowing researchers to observe file behavior in a safe, virtualized environment. Strategically, its free and open-source nature makes it accessible for organizations of all sizes to build their own analysis pipelines. BitLocker is for encryption, and Tripwire is for file integrity. While ANY.RUN is also a sandbox, the source specifically highlights Cuckoo's status in the 'free analysis system' category. Evaluators use Cuckoo to train analysts in identifying malware features without endangering production hosts.",
    "type": "single",
    "options": [
      "BitLocker",
      "Cuckoo Sandbox",
      "Tripwire",
      "ANY.RUN"
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 195,
    "category": "Digital Forensics",
    "difficulty": "expert",
    "question": "Compare the security trade-offs between Virtual Machines (VMs) and Containers (e.g., Docker) for high-stakes malware analysis:\n\n| Method | Isolation Depth | Performance Overhead |\n|---|---|---|\n| Virtual Machine (VM) | High (Full Guest OS) | Moderate/High |\n| Container (Docker) | Moderate (Shared Kernel) | Low/Minimal |\n\nWhich approach is strategically superior for executing dangerous malware samples in a forensic setting?",
    "hint": "",
    "explanation": "For high-stakes analysis, 'Isolation Depth' is the critical factor. A VM provides a completely separate virtualized hardware environment and a full Guest OS, making it much harder for a 'kernel-escape' exploit to reach the analyst's real computer. Strategically, the 'performance overhead' is a trade-off that senior technical evaluators are willing to accept for this enhanced safety. Containers share the underlying host OS kernel, meaning a sophisticated malware sample could potentially compromise the entire physical server if it breaks out. Understanding these isolation layers is fundamental for lead technical evaluators. VMs remain the standard for safe, high-threat forensic execution.",
    "type": "single",
    "options": [
      "Containers, because they allow for faster analysis cycles due to low overhead.",
      "Virtual Machines, because the deeper isolation protects the host kernel from escape exploits.",
      "Both are equally dangerous and should only be used on physical air-gapped servers.",
      "Containers, because they are easier to move between Apple and Windows platforms."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 196,
    "category": "Digital Forensics",
    "difficulty": "expert",
    "question": "Briefly define the 'Chain of Custody' and its strategic importance in cybersecurity forensics.",
    "hint": "",
    "explanation": "The Chain of Custody is a continuous, chronological record of every individual who has handled, examined, or stored the digital evidence. Strategically, this is the legal foundation of any investigation; if a gap in the record exists, the evidence can be successfully challenged as having been tampered with or 'planted.' Evaluators insist on strict documentation from the moment of seizure through the entire analysis phase. This ensures the 'Admissibility' of the findings in a legal proceeding. Without a solid chain, even the most advanced technical analysis is legally worthless. It is the human record that supports the technical hash verification.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "Chronological documentation of evidence handling",
      "Paper trail for evidence",
      "Evidence log",
      "Record of evidence collection, control, and transfer"
    ]
  },
  {
    "id": 197,
    "category": "System Hardening",
    "difficulty": "expert",
    "question": "What is the strategic value of the 'Malware Removal Tool' (MRT) monitoring for infections at system restart and user login?",
    "hint": "",
    "explanation": "Cybersecurity is a race between attackers and defenders; often, an infection occurs before a vendor has released a signature. By monitoring for malware during boot and login, the MRT ensures that once a detection rule is updated, the system can remediate any 'legacy' infections that were previously missed. Strategically, this handles the remediation phase of incident response automatically, reducing the burden on IT staff. It acts as the 'deep-clean' cycle compared to XProtect's 'spot-check'. This layered approach is a hallmark of robust endpoint protection systems. It does not replace the need for prevention but significantly strengthens the response.",
    "type": "single",
    "options": [
      "It eliminates the need for any signature-based detection software.",
      "It provides remediation for infections that may have occurred before detection rules were updated.",
      "It allows the system to boot without using the BIOS or UEFI.",
      "It is the only way to track a stolen Mac using location services."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 198,
    "category": "Digital Forensics",
    "difficulty": "expert",
    "question": "In a forensic synthesis, why must an analyst verify the hash of a 'forensic image' immediately after its creation?",
    "hint": "",
    "explanation": "The creation of a forensic image (a bit-for-bit copy of a drive) is the most critical step in an investigation. Verifying the hash immediately proves that the copy is 100% identical to the original suspect drive at the time of collection. Strategically, the analyst will work on the image, not the original, and this initial hash is the 'benchmark' for all future verification. If the hash matches later in the investigation, the analyst can prove no changes were made during the analysis. This ensures the scientific validity of the findings. It is the first step in protecting the integrity of the entire case.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "To establish integrity",
      "To prove the copy is an exact duplicate",
      "To ensure no data was altered during imaging",
      "Verify integrity"
    ]
  },
  {
    "id": 199,
    "category": "System Hardening",
    "difficulty": "expert",
    "question": "Identify the specific software feature used by Microsoft Windows for Full Disk Encryption (FDE).",
    "hint": "",
    "explanation": "BitLocker is the native, integrated FDE solution for the Windows ecosystem, designed to protect data at rest. Strategically, its tight integration with the OS and the motherboard's TPM chip provides a seamless, high-security environment for endpoints. By encrypting the entire drive—including the OS, swap files, and memory hibernations—it ensures that no data can be recovered if the machine is stolen. For lead technical evaluators, BitLocker is the primary tool for mitigating the 'Theft' category of cyber threats in a Windows environment. It is the software-level companion to the hardware-level TPM vault.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": [
      "BitLocker",
      "Windows BitLocker"
    ]
  },
  {
    "id": 200,
    "category": "Threats & Vulnerabilities",
    "difficulty": "expert",
    "question": "Differentiate the strategic risk of a 'State-sponsored attacker' from a typical 'Amateur attacker' (Script Kiddie).",
    "hint": "",
    "explanation": "State-sponsored actors (APTs) are the most sophisticated threat in the taxonomy, possessing the funding and patience to stay hidden within a network for years (persistence). Strategically, they are not looking for a quick ransom; they are looking for 'Intellectual Property' or 'State Secrets,' or waiting to perform 'Sabotage' on critical infrastructure. Amateur attackers are typically loud, profit-driven, and use easily detectable, publicly available scripts. Defending against state actors requires advanced 'Threat Hunting' and behavioral analytics, whereas amateurs are usually caught by standard signatures. Mastery level involves understanding that the identity of the actor determines the depth of the defense required.",
    "type": "single",
    "options": [
      "Amateurs have more funding and focus on long-term sabotage.",
      "State-sponsored actors possess vast resources and prioritize long-term espionage and national interests.",
      "Amateurs use custom-coded zero-day exploits, while State-sponsored use only public scripts.",
      "There is no difference; both are equally easily blocked by a standard firewall."
    ],
    "correct": [
      1
    ],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 201,
    "category": "Network Defense",
    "difficulty": "easy",
    "question": "In a Linux environment, a professional needs to use the standard kernel-level tool to configure network access rules. What is the name of this application?",
    "hint": "It provides packet filtering via the Netfilter framework.",
    "explanation": "iptables (and its modern successor nftables) provide kernel-level packet filtering via the Netfilter framework, allowing administrators to define rules for accepting, dropping, or forwarding network packets.",
    "type": "single",
    "options": [
      "iptables",
      "firewalld",
      "tcpdump",
      "netstat"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 202,
    "category": "Cryptography & Data Security",
    "difficulty": "easy",
    "question": "A security administrator needs to enable a feature in the BIOS to support BitLocker Full Disk Encryption (FDE). What specialised chip/module must be enabled?",
    "hint": "It is a hardware-based security component on the motherboard.",
    "explanation": "The Trusted Platform Module (TPM) is a hardware-based security chip that stores encryption keys and certificates. BitLocker requires the TPM to verify boot integrity and protect the volume master key.",
    "type": "single",
    "options": [
      "Trusted Platform Module (TPM)",
      "Secure Boot Module (SBM)",
      "AES Encryption Engine",
      "Hardware Security Module (HSM)"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 203,
    "category": "Cryptography & Data Security",
    "difficulty": "easy",
    "question": "What Windows feature allows encryption of specific files or folders, rather than the entire drive?",
    "hint": "It provides granular, user-level encryption tied to the user's certificate.",
    "explanation": "The Encrypting File System (EFS) provides granular, user-level encryption for individual files and folders, tied to the user's RSA certificate stored in Windows.",
    "type": "single",
    "options": [
      "Encrypting File System (EFS)",
      "BitLocker To Go",
      "Windows Defender Encryption",
      "NTFS Permissions"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 204,
    "category": "System Hardening",
    "difficulty": "easy",
    "question": "An Apple administrator wants to ensure only authentic, digitally-signed software is installed. What macOS security feature is responsible for this?",
    "hint": "It checks the developer's notarisation before allowing installation.",
    "explanation": "Gatekeeper ensures that only software from Apple-notarised developers can be installed, preventing execution of unauthorized or malicious code on macOS systems.",
    "type": "single",
    "options": [
      "Gatekeeper",
      "XProtect",
      "FileVault",
      "Keychain Access"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 205,
    "category": "Cryptography & Data Security",
    "difficulty": "easy",
    "question": "When using the steghide embed command, the user is asked for a passphrase. What impact does this have on the security of the hidden file?",
    "hint": "Think about what happens beyond just hiding the data.",
    "explanation": "The passphrase combines concealment with cryptographic protection — even if steganography is detected, the hidden content remains encrypted and unreadable without the correct passphrase.",
    "type": "single",
    "options": [
      "It adds a layer of encryption to the hidden data",
      "It compresses the data to save space",
      "It makes the carrier image larger",
      "It converts the image to a different format"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 206,
    "category": "Cryptography & Data Security",
    "difficulty": "easy",
    "question": "After embedding data into an image using steghide, a technician compares the original and the stego-image. What visual change is expected?",
    "hint": "Consider the fundamental goal of steganography.",
    "explanation": "Steganography's primary goal is to avoid suspicion — steghide hides data in the least significant bits without altering the visual characteristics of the carrier image.",
    "type": "single",
    "options": [
      "No visual change is expected",
      "The image appears slightly blurred",
      "The file size doubles",
      "Colour artefacts appear around edges"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 207,
    "category": "System Hardening",
    "difficulty": "easy",
    "question": "What Linux command displays the manual page for any installed command?",
    "hint": "It is often the first command new Linux users learn.",
    "explanation": "The 'man' command (short for manual) displays comprehensive documentation including syntax, flags, and examples for any installed command. It is an essential reference tool for system administrators.",
    "type": "single",
    "options": ["man", "help", "info", "doc"],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 208,
    "category": "System Hardening",
    "difficulty": "easy",
    "question": "Which command prints text to the terminal and is commonly used in shell scripts for status messages and configuration writes?",
    "hint": "It 'echoes' whatever you give it.",
    "explanation": "The echo command outputs its arguments to standard output. In security contexts, it is frequently used to append rules to configuration files (e.g., echo 'rule' >> firewall.conf) and to produce status messages in automation scripts.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": ["echo", "Echo", "ECHO"]
  },
  {
    "id": 209,
    "category": "Cryptography & Data Security",
    "difficulty": "medium",
    "question": "Which OpenSSL sub-command is used to perform a diagnostic TLS handshake and inspect the certificate chain of a remote server?",
    "hint": "Think of connecting as a client to the server.",
    "explanation": "The 'openssl s_client' sub-command initiates a TLS connection to a specified host and port, displaying the full certificate chain, negotiated protocol version, and cipher suite — essential for auditing web service security.",
    "type": "single",
    "options": ["openssl s_client", "openssl verify", "openssl x509", "openssl connect"],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 210,
    "category": "Cryptography & Data Security",
    "difficulty": "medium",
    "question": "What does the '-salt' flag do when encrypting a file with 'openssl enc'?",
    "hint": "It adds randomness to the encryption process.",
    "explanation": "The -salt flag prepends random bytes to the data before encryption. This ensures that encrypting the same plaintext with the same password produces different ciphertext each time, defending against rainbow-table and pre-computation attacks.",
    "type": "single",
    "options": [
      "Adds random bytes to prevent rainbow-table attacks",
      "Increases the encryption key length",
      "Compresses the file before encryption",
      "Adds a digital signature to the output"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 211,
    "category": "Cryptography & Data Security",
    "difficulty": "hard",
    "question": "Which OpenSSL command generates a 4096-bit RSA private key and saves it to a file?",
    "hint": "Think about which sub-command generates RSA keys.",
    "explanation": "The command 'openssl genrsa -out key.pem 4096' generates a 4096-bit RSA private key. This key serves as the foundation for TLS certificates and PKI systems. The private key file must be secured with chmod 600.",
    "type": "single",
    "options": [
      "openssl genrsa -out key.pem 4096",
      "openssl rsa -generate -bits 4096",
      "openssl keygen -rsa -size 4096",
      "openssl create-key -algorithm rsa -length 4096"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 212,
    "category": "System Hardening",
    "difficulty": "medium",
    "question": "Why is it important to run 'which <command>' before executing security tools on a potentially compromised system?",
    "hint": "Consider what an attacker might place in the PATH.",
    "explanation": "The 'which' command shows the full filesystem path of a command. On a compromised system, attackers may place trojanised binaries earlier in the PATH variable, so running 'which' first verifies that you are executing the legitimate system binary and not a malicious replacement.",
    "type": "single",
    "options": [
      "To verify the binary is the legitimate system copy, not a trojanised replacement",
      "To check if the command requires root privileges",
      "To see the command's version number",
      "To determine how much disk space the binary uses"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 213,
    "category": "Digital Forensics",
    "difficulty": "easy",
    "question": "Which Linux command displays the history of previously executed shell commands, providing forensic evidence of user activity?",
    "hint": "It shows what was typed in the terminal previously.",
    "explanation": "The 'history' command displays a numbered list of previously executed commands in the current shell session. During forensic investigations, examining command history can reveal an attacker's actions, tools used, and files accessed on a compromised system.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": ["history", "History", "HISTORY"]
  },
  {
    "id": 214,
    "category": "System Hardening",
    "difficulty": "medium",
    "question": "What is the purpose of the 'tee' command in Linux?",
    "hint": "Think of a T-shaped pipe fitting that splits flow into two directions.",
    "explanation": "The tee command reads from standard input and writes to both standard output and one or more files simultaneously. This is invaluable during incident response — analysts can document all command output to a log file while still monitoring results in real-time on screen.",
    "type": "single",
    "options": [
      "Splits output to both screen and a file simultaneously",
      "Creates a new terminal session",
      "Compresses files using the tar algorithm",
      "Tests network connectivity to a remote host"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 215,
    "category": "Cryptography & Data Security",
    "difficulty": "hard",
    "question": "Which of the following are valid uses of the 'openssl rand' command? (Select all that apply)",
    "hint": "Think about what cryptographically secure random data can be used for.",
    "explanation": "openssl rand generates cryptographically secure pseudo-random data using the system's CSPRNG. It can output in Base64 (-base64) or hexadecimal (-hex) format, making it suitable for generating encryption keys, API tokens, session IDs, nonces, and strong passwords.",
    "type": "multi",
    "options": [
      "Generate strong encryption keys",
      "Create cryptographically secure API tokens",
      "Compress files with random padding",
      "Produce session IDs and nonces"
    ],
    "correct": [0, 1, 3],
    "selectCount": 3,
    "acceptedAnswers": []
  },
  {
    "id": 216,
    "category": "System Hardening",
    "difficulty": "medium",
    "question": "Which command extracts only the first field (usernames) from /etc/passwd using the colon as a delimiter?",
    "hint": "This command 'cuts' fields from structured text.",
    "explanation": "The command 'cut -d':' -f1 /etc/passwd' uses the colon delimiter (-d':') and extracts field 1 (-f1), which contains usernames. This is essential for auditing user accounts and detecting unauthorized additions to the system.",
    "type": "single",
    "options": [
      "cut -d':' -f1 /etc/passwd",
      "grep -f1 /etc/passwd",
      "awk /etc/passwd -field 1",
      "sed -n 1p /etc/passwd"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 217,
    "category": "Threats & Vulnerabilities",
    "difficulty": "easy",
    "question": "What does OWASP stand for?",
    "hint": "It is a non-profit foundation focused on web application security.",
    "explanation": "OWASP stands for Open Worldwide Application Security Project. It is a non-profit foundation that produces freely available resources, tools, and standards for improving web application security, including the widely referenced OWASP Top 10.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": ["Open Worldwide Application Security Project", "open worldwide application security project", "OWASP", "Open Web Application Security Project", "open web application security project"]
  },
  {
    "id": 218,
    "category": "Threats & Vulnerabilities",
    "difficulty": "medium",
    "question": "According to the OWASP Top 10 (2025), which category is ranked #1 as the most critical web application security risk?",
    "hint": "It relates to users acting outside their intended permissions.",
    "explanation": "Broken Access Control remains at #1 in the 2025 OWASP Top 10, found in 100% of applications tested. It covers scenarios where users can access resources or perform actions beyond their intended permissions, including IDOR, privilege escalation, URL parameter tampering, JWT/cookie manipulation, and CORS misconfiguration.",
    "type": "single",
    "options": [
      "Broken Access Control",
      "Injection",
      "Cryptographic Failures",
      "Security Misconfiguration"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 219,
    "category": "Threats & Vulnerabilities",
    "difficulty": "hard",
    "question": "Which of the following are NEW categories introduced in the OWASP Top 10 (2025)? (Select all that apply)",
    "hint": "Two categories are entirely new in 2025 — one related to dependencies and one related to error handling.",
    "explanation": "The 2025 OWASP Top 10 introduced two new categories: A03 Software Supply Chain Failures (reflecting risks like SolarWinds and Log4Shell) and A10 Mishandling of Exceptional Conditions (replacing SSRF, focusing on error handling and failing open). Insecure Design and Security Misconfiguration existed in 2021 but were reshuffled.",
    "type": "multi",
    "options": [
      "Software Supply Chain Failures",
      "Mishandling of Exceptional Conditions",
      "Insecure Design",
      "Security Misconfiguration"
    ],
    "correct": [0, 1],
    "selectCount": 2,
    "acceptedAnswers": []
  },
  {
    "id": 220,
    "category": "Threats & Vulnerabilities",
    "difficulty": "medium",
    "question": "In the OWASP Top 10 (2025), which NEW category addresses risks from vulnerable third-party dependencies, compromised upstream packages, and untracked component versions?",
    "hint": "Think about SolarWinds and Log4Shell — real-world supply chain attacks.",
    "explanation": "OWASP A03: Software Supply Chain Failures addresses risks from vulnerable/outdated dependencies, compromised upstream packages, and lack of SBOM management. Real-world examples include SolarWinds (2019), Log4Shell (2021), and the Bybit hack (2025).",
    "type": "single",
    "options": [
      "A03: Software Supply Chain Failures",
      "A08: Software or Data Integrity Failures",
      "A02: Security Misconfiguration",
      "A06: Insecure Design"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 221,
    "category": "Threats & Vulnerabilities",
    "difficulty": "hard",
    "question": "What is OWASP A09 (2025) 'Security Logging & Alerting Failures', and why is 'Alerting' emphasised?",
    "hint": "Without this capability, breaches can go undetected for years.",
    "explanation": "A09 is Security Logging & Alerting Failures. The name emphasises not just logging but also active alerting to drive incident response. Without logging AND alerting, breaches go undetected for years. Prevention includes: logging all security-relevant events, append-only audit trails, honeytokens, SOC playbooks, and adopting NIST 800-61r2 for incident response.",
    "type": "single",
    "options": [
      "Security Logging & Alerting Failures — emphasises active response to logged events",
      "Software or Data Integrity Failures — unsigned code allows supply-chain attacks",
      "Broken Access Control — users escalate privileges undetected",
      "Authentication Failures — stolen credentials remain valid"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 222,
    "category": "Threats & Vulnerabilities",
    "difficulty": "easy",
    "question": "What is SQL Injection?",
    "hint": "It involves inserting malicious code into database queries through input fields.",
    "explanation": "SQL Injection is a code-injection attack where malicious SQL statements are inserted into input fields (login forms, search boxes, URL parameters) that interact with a database. The database executes the injected SQL as a legitimate query, potentially allowing the attacker to bypass authentication, extract sensitive data, modify records, or even execute operating system commands.",
    "type": "single",
    "options": [
      "Inserting malicious SQL code into input fields to manipulate database queries",
      "Encrypting database records to prevent unauthorized access",
      "Using SQL commands to create secure database connections",
      "A method of database backup and recovery"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 223,
    "category": "Threats & Vulnerabilities",
    "difficulty": "medium",
    "question": "What is the PRIMARY defence against SQL Injection attacks?",
    "hint": "It separates SQL code from user-supplied data.",
    "explanation": "Parameterised queries (prepared statements) are the primary defence against SQL injection. They separate SQL code from data by using placeholders for user input — the database treats the input strictly as data, never as executable SQL code. This completely prevents injection regardless of what the user types.",
    "type": "single",
    "options": [
      "Parameterised queries (prepared statements)",
      "Web Application Firewall (WAF)",
      "Input length validation",
      "Disabling database error messages"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 224,
    "category": "Threats & Vulnerabilities",
    "difficulty": "hard",
    "question": "In a Blind SQL Injection attack, how does the attacker extract information when the application does not return data directly?",
    "hint": "The attacker observes differences in application behaviour or response timing.",
    "explanation": "In Blind SQL Injection, the application does not display query results directly. The attacker infers information by observing: (1) Boolean-based — different application responses for true/false conditions, or (2) Time-based — injecting SLEEP() or WAITFOR DELAY to cause deliberate delays, measuring whether the condition was true based on response time.",
    "type": "single",
    "options": [
      "By observing true/false responses or deliberate time delays in server responses",
      "By reading database error messages displayed on the page",
      "By intercepting encrypted database traffic with Wireshark",
      "By brute-forcing the database password through the login form"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 225,
    "category": "Network Defense",
    "difficulty": "easy",
    "question": "What is the primary security risk of using Telnet for remote administration?",
    "hint": "Consider what happens to your credentials during transmission.",
    "explanation": "Telnet transmits all data — including usernames, passwords, and commands — in cleartext (unencrypted). Anyone on the same network segment can capture credentials using a packet analyser like Wireshark or tcpdump. Telnet should always be replaced with SSH, which encrypts all traffic.",
    "type": "single",
    "options": [
      "All data including credentials is transmitted in cleartext",
      "It uses too much network bandwidth",
      "It does not support remote command execution",
      "It requires a graphical user interface"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 226,
    "category": "Network Defense",
    "difficulty": "medium",
    "question": "Which SSH configuration setting should be set to 'no' to prevent direct root access via SSH?",
    "hint": "It controls whether the root user can log in directly over SSH.",
    "explanation": "Setting 'PermitRootLogin no' in /etc/ssh/sshd_config prevents direct root access via SSH. This is a critical hardening step — administrators must log in with a regular account and use sudo for privileged operations, providing an audit trail of who performed administrative actions.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": ["PermitRootLogin", "permitrootlogin", "PermitRootLogin no"]
  },
  {
    "id": 227,
    "category": "Network Defense",
    "difficulty": "medium",
    "question": "Which of the following are advantages of SSH over Telnet? (Select all that apply)",
    "hint": "Think about the security properties SSH provides that Telnet lacks.",
    "explanation": "SSH provides encrypted communication (protecting credentials and data), public-key authentication (eliminating password-based attacks), and HMAC integrity checking (detecting any modification of data in transit). Telnet provides none of these — all data is sent in cleartext with no integrity or authentication mechanisms beyond basic passwords.",
    "type": "multi",
    "options": [
      "Encrypted communication",
      "Public-key authentication",
      "Integrity checking (HMAC)",
      "Faster connection speed"
    ],
    "correct": [0, 1, 2],
    "selectCount": 3,
    "acceptedAnswers": []
  },
  {
    "id": 228,
    "category": "Security Assessment",
    "difficulty": "easy",
    "question": "What is Wireshark primarily used for?",
    "hint": "It captures and analyses network packets.",
    "explanation": "Wireshark is the world's most widely used network protocol analyser. It captures live network traffic or reads saved PCAP files and provides deep inspection of hundreds of protocols — from Ethernet frames (Layer 2) through application-layer protocols like HTTP, DNS, and TLS (Layer 7).",
    "type": "single",
    "options": [
      "Capturing and analysing network traffic at the packet level",
      "Scanning for open ports on remote hosts",
      "Managing firewall rules and access control lists",
      "Encrypting network communications"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 229,
    "category": "Security Assessment",
    "difficulty": "medium",
    "question": "Which Wireshark display filter would you use to show only SYN packets (indicating potential port scanning)?",
    "hint": "SYN is a TCP flag. SYN-only packets have SYN=1 and ACK=0.",
    "explanation": "The filter 'tcp.flags.syn == 1 && tcp.flags.ack == 0' shows only TCP SYN packets without the ACK flag — these are the initial packets of a TCP handshake. A large volume of SYN-only packets to sequential ports is a strong indicator of port scanning activity.",
    "type": "single",
    "options": [
      "tcp.flags.syn == 1 && tcp.flags.ack == 0",
      "tcp.port == syn",
      "ip.flags.scan == true",
      "frame.type == SYN"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 230,
    "category": "Security Assessment",
    "difficulty": "hard",
    "question": "What Wireshark feature allows you to reconstruct and read the full content of a communication between two hosts, including cleartext credentials sent over HTTP or Telnet?",
    "hint": "It reassembles all packets in a connection into a readable conversation.",
    "explanation": "The 'Follow TCP Stream' feature in Wireshark reassembles all packets in a TCP connection into a single readable conversation. This is invaluable for forensic analysis — it can reveal cleartext credentials transmitted over HTTP POST requests, Telnet sessions, or FTP logins.",
    "type": "single",
    "options": [
      "Follow TCP Stream",
      "Protocol Hierarchy Statistics",
      "IO Graph",
      "Expert Information"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 231,
    "category": "Network Defense",
    "difficulty": "easy",
    "question": "What command would you use to query the DNS A record for 'example.com'?",
    "hint": "It is one of the most basic network diagnostic commands.",
    "explanation": "The command 'nslookup example.com' queries the configured DNS server to resolve the domain name to its IP address. It is a fundamental network diagnostic tool used to verify DNS resolution, detect DNS hijacking, and troubleshoot connectivity issues.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": ["nslookup example.com", "nslookup", "dig example.com"]
  },
  {
    "id": 232,
    "category": "Network Defense",
    "difficulty": "medium",
    "question": "What DNS-based attack involves encoding data inside DNS queries to exfiltrate information through firewalls that allow DNS traffic?",
    "hint": "Look for unusually long subdomain strings in DNS queries.",
    "explanation": "DNS Tunnelling encodes data within DNS query names (using long subdomain strings) or TXT record responses to create a covert communication channel. Because most firewalls allow DNS traffic (port 53), this technique can bypass network controls to exfiltrate data or maintain command-and-control (C2) connections.",
    "type": "single",
    "options": [
      "DNS Tunnelling",
      "DNS Cache Poisoning",
      "DNS Amplification",
      "DNS Hijacking"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 233,
    "category": "Threats & Vulnerabilities",
    "difficulty": "expert",
    "question": "Match each OWASP Top 10 (2025) category with its description:\n\n| Category | Description |\n| --- | --- |\n| A01: Broken Access Control | ? |\n| A03: Software Supply Chain Failures | ? |\n| A06: Insecure Design | ? |\n| A10: Mishandling of Exceptional Conditions | ? |\n\nWhich of the following correctly pairs A10?",
    "hint": "This is a new category in 2025 that replaced SSRF.",
    "explanation": "OWASP A10: Mishandling of Exceptional Conditions is new in 2025. It focuses on improper error handling, failing open (instead of closed), error messages leaking sensitive data, unchecked return values, and state corruption. Prevention: catch every exception at the point of origin, always fail closed, use a global exception handler, rate limiting, and centralised error handling.",
    "type": "single",
    "options": [
      "Improper error handling, failing open, state corruption in transactions",
      "Users acting outside intended permissions — IDOR, privilege escalation",
      "Compromised upstream packages, untracked dependencies, no SBOM",
      "Design and architectural flaws — requires threat modelling, not just secure coding"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 234,
    "category": "Threats & Vulnerabilities",
    "difficulty": "medium",
    "question": "In the OWASP Top 10 (2025), Security Misconfiguration moved from which position to which?",
    "hint": "It was lower in 2021 but moved up in 2025 — found in 100% of applications tested.",
    "explanation": "Security Misconfiguration moved from #5 (A05 in 2021) to #2 (A02 in 2025). It was found in 100% of applications tested and covers missing hardening, default credentials, unnecessary features, verbose errors, missing security headers, and unpatched systems.",
    "type": "single",
    "options": [
      "From #5 to #2",
      "From #3 to #1",
      "From #7 to #2",
      "From #2 to #5"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 235,
    "category": "Threats & Vulnerabilities",
    "difficulty": "hard",
    "question": "Which of the following are prevention measures for OWASP A07 (2025) Authentication Failures? (Select all that apply)",
    "hint": "Think about modern authentication best practices recommended by NIST.",
    "explanation": "A07 prevention includes: enforcing MFA, checking passwords against breach lists (e.g., haveibeenpwned.com), aligning with NIST 800-63b guidelines, and never forcing password rotation unless a breach is suspected. Using CAPTCHA alone is insufficient — it helps but is not a primary authentication control.",
    "type": "multi",
    "options": [
      "Enforce multi-factor authentication (MFA)",
      "Check new passwords against known breach lists",
      "Align with NIST 800-63b password guidelines",
      "Force password rotation every 30 days"
    ],
    "correct": [0, 1, 2],
    "selectCount": 3,
    "acceptedAnswers": []
  },
  {
    "id": 236,
    "category": "Threats & Vulnerabilities",
    "difficulty": "medium",
    "question": "What does OWASP A10 (2025) 'Mishandling of Exceptional Conditions' recommend as the correct way to handle a failed multi-step transaction?",
    "hint": "Think about what happens when a bank transfer is interrupted midway.",
    "explanation": "OWASP A10 recommends 'failing closed' — rolling back the entire transaction and starting over. Attempting to recover a transaction partway through can create unrecoverable errors or exploitable state corruption. For example, in a financial transaction (debit user → credit destination → log), an interruption without proper rollback could allow an attacker to drain accounts.",
    "type": "single",
    "options": [
      "Roll back the entire transaction (fail closed) and start over",
      "Continue from the last successful step",
      "Log the error and allow the partial transaction to complete",
      "Retry the failed step automatically without user notification"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 237,
    "category": "Threats & Vulnerabilities",
    "difficulty": "expert",
    "question": "Which of the following real-world incidents are directly related to OWASP A03 (2025) Software Supply Chain Failures? (Select all that apply)",
    "hint": "These all involved compromised or vulnerable upstream components.",
    "explanation": "All three are supply chain attacks: SolarWinds (2019) involved a trojanised software update; Log4Shell (2021) was a critical vulnerability in the widely-used Log4j library; the Bybit hack (2025) exploited supply chain weaknesses. A brute-force attack on SSH is an authentication attack (A07), not a supply chain issue.",
    "type": "multi",
    "options": [
      "SolarWinds Orion compromise (2019)",
      "Log4Shell vulnerability (2021)",
      "Bybit cryptocurrency hack (2025)",
      "Brute-force attack on SSH credentials"
    ],
    "correct": [0, 1, 2],
    "selectCount": 3,
    "acceptedAnswers": []
  },
  {
    "id": 238,
    "category": "Threats & Vulnerabilities",
    "difficulty": "hard",
    "question": "What is the key difference between OWASP A03 (Software Supply Chain Failures) and A08 (Software or Data Integrity Failures)?",
    "hint": "One focuses on where components come from, the other on verifying they haven't been tampered with.",
    "explanation": "A03 focuses on the supply chain itself — tracking dependencies, monitoring for vulnerabilities in upstream packages, SBOM management, and trusting sources. A08 focuses on verifying integrity at a lower level — digital signatures, CI/CD pipeline security, preventing insecure deserialisation, and ensuring updates haven't been tampered with.",
    "type": "single",
    "options": [
      "A03 addresses supply chain risks (dependency tracking), A08 addresses integrity verification (signatures, CI/CD)",
      "A03 focuses on open-source only, A08 focuses on commercial software",
      "A03 is about network security, A08 is about application security",
      "There is no meaningful difference — they cover the same risks"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 239,
    "category": "Threats & Vulnerabilities",
    "difficulty": "medium",
    "question": "According to OWASP A04 (2025) Cryptographic Failures, by what year should organisations prepare for post-quantum cryptography?",
    "hint": "Quantum computers may break current encryption algorithms within the next decade.",
    "explanation": "OWASP A04 recommends organisations prepare for post-quantum cryptography by 2030. Current algorithms like RSA and ECC may become vulnerable to quantum computing attacks. Organisations should begin planning migration to quantum-resistant algorithms (e.g., CRYSTALS-Kyber, CRYSTALS-Dilithium) identified by NIST.",
    "type": "single",
    "options": [
      "2030",
      "2025",
      "2035",
      "2040"
    ],
    "correct": [0],
    "selectCount": 1,
    "acceptedAnswers": []
  },
  {
    "id": 240,
    "category": "Threats & Vulnerabilities",
    "difficulty": "easy",
    "question": "What does 'SBOM' stand for in the context of OWASP A03 Software Supply Chain Failures?",
    "hint": "It's an inventory of all components in your software.",
    "explanation": "SBOM stands for Software Bill of Materials. It is a formal, structured list of all components, libraries, and dependencies that make up a software product. OWASP A03 recommends SBOM management to track transitive dependencies and identify vulnerable components across the software supply chain.",
    "type": "input",
    "options": [],
    "correct": [],
    "selectCount": 0,
    "acceptedAnswers": ["Software Bill of Materials", "software bill of materials", "SBOM"]
  }
];
