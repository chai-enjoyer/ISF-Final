/* ───────────────────────────────────────────────────────────
   CLI Simulation Scenarios
   Source: Data/Commands/Commands_easy.txt
           Data/Commands/Commands_hard.txt
           + additional basic Linux scenarios
   ─────────────────────────────────────────────────────────── */

const cliScenarios = [

  /* ══════════════════════════════════════════════════════════
     BASIC LINUX USAGE (custom)
     ══════════════════════════════════════════════════════════ */

  {
    id: "BAS-01", difficulty: "easy", category: "Basic Linux",
    type: "command",
    scenario: "You've just logged into a Linux server and need to see which directory you are currently in. Print the current working directory.",
    prompt: "user@linux:~$",
    expected: "pwd",
    variations: ["/bin/pwd"],
    explanation: "The pwd (print working directory) command displays the absolute path of the directory you are currently in — essential for orientation in the file system."
  },
  {
    id: "BAS-02", difficulty: "easy", category: "Basic Linux",
    type: "command",
    scenario: "You need to navigate into the /etc directory to review system configuration files.",
    prompt: "user@linux:~$",
    expected: "cd /etc",
    variations: ["cd /etc/"],
    explanation: "The cd (change directory) command moves you to the specified path. The /etc directory contains critical system configuration files."
  },
  {
    id: "BAS-03", difficulty: "easy", category: "Basic Linux",
    type: "command",
    scenario: "You want to display the contents of the file /etc/hostname to check the system's hostname.",
    prompt: "user@linux:~$",
    expected: "cat /etc/hostname",
    variations: ["less /etc/hostname", "more /etc/hostname"],
    explanation: "The cat command concatenates and displays file contents. It's the quickest way to read small config files."
  },
  {
    id: "BAS-04", difficulty: "easy", category: "Basic Linux",
    type: "command",
    scenario: "You need to copy a file named evidence.log to a backup directory at /tmp/backup/.",
    prompt: "user@linux:~$",
    expected: "cp evidence.log /tmp/backup/",
    variations: ["cp evidence.log /tmp/backup", "cp ./evidence.log /tmp/backup/"],
    explanation: "The cp command copies files. Preserving evidence copies is critical in forensic workflows."
  },
  {
    id: "BAS-05", difficulty: "easy", category: "Basic Linux",
    type: "command",
    scenario: "You need to move a file named report.txt from the current directory into /home/user/documents/.",
    prompt: "user@linux:~$",
    expected: "mv report.txt /home/user/documents/",
    variations: ["mv report.txt /home/user/documents", "mv ./report.txt /home/user/documents/"],
    explanation: "The mv command moves (or renames) files. Moving files to organised directories supports incident documentation."
  },
  {
    id: "BAS-06", difficulty: "easy", category: "Basic Linux",
    type: "command",
    scenario: "A suspicious file named malware.sh was found. Delete it immediately.",
    prompt: "user@linux:~$",
    expected: "rm malware.sh",
    variations: ["rm -f malware.sh", "rm ./malware.sh"],
    explanation: "The rm command removes files. The -f flag forces removal without confirmation. Always verify the target before deleting."
  },
  {
    id: "BAS-07", difficulty: "easy", category: "Basic Linux",
    type: "command",
    scenario: "You want to quickly view the last 20 lines of /var/log/syslog to check recent system events.",
    prompt: "user@linux:~$",
    expected: "tail -20 /var/log/syslog",
    variations: ["tail -n 20 /var/log/syslog", "tail -n20 /var/log/syslog", "tail --lines=20 /var/log/syslog"],
    explanation: "The tail command shows the end of a file. Using -n or a number flag limits the output to a specific line count."
  },
  {
    id: "BAS-08", difficulty: "easy", category: "Basic Linux",
    type: "command",
    scenario: "You need to search for the word 'error' inside the file /var/log/syslog.",
    prompt: "user@linux:~$",
    expected: "grep error /var/log/syslog",
    variations: ["grep 'error' /var/log/syslog", "grep \"error\" /var/log/syslog", "grep -i error /var/log/syslog"],
    explanation: "The grep utility filters text by pattern. Using -i makes the search case-insensitive — useful for log analysis."
  },
  {
    id: "BAS-09", difficulty: "easy", category: "Basic Linux",
    type: "command",
    scenario: "You need to check the current user you are logged in as.",
    prompt: "user@linux:~$",
    expected: "whoami",
    variations: ["id -un"],
    explanation: "The whoami command prints the effective username. This is essential for verifying your privilege level before performing sensitive operations."
  },
  {
    id: "BAS-10", difficulty: "easy", category: "Basic Linux",
    type: "command",
    scenario: "You need to clear the terminal screen to remove clutter during an investigation.",
    prompt: "user@linux:~$",
    expected: "clear",
    variations: [],
    explanation: "The clear command resets the terminal display. Keyboard shortcut: Ctrl+L."
  },
  {
    id: "BAS-11", difficulty: "easy", category: "Basic Linux",
    type: "command",
    scenario: "You want to see the manual page for the chmod command to understand its options.",
    prompt: "user@linux:~$",
    expected: "man chmod",
    variations: ["chmod --help"],
    explanation: "The man command opens the manual page for any command. It's the authoritative reference for flags and usage."
  },
  {
    id: "BAS-12", difficulty: "easy", category: "Basic Linux",
    type: "command",
    scenario: "You need to count the number of lines in the file /var/log/auth.log to measure log volume.",
    prompt: "user@linux:~$",
    expected: "wc -l /var/log/auth.log",
    variations: ["cat /var/log/auth.log | wc -l"],
    explanation: "The wc (word count) command with -l counts lines. Useful for measuring log volume and detecting anomalous spikes."
  },
  {
    id: "BAS-13", difficulty: "easy", category: "Basic Linux",
    type: "command",
    scenario: "Display disk usage in human-readable format to check available storage space.",
    prompt: "user@linux:~$",
    expected: "df -h",
    variations: ["df -H", "df --human-readable"],
    explanation: "The df command reports file system disk space usage. The -h flag shows sizes in KB/MB/GB instead of blocks."
  },
  {
    id: "BAS-14", difficulty: "easy", category: "Basic Linux",
    type: "command",
    scenario: "You need to write the text 'Scan complete' to a file named status.txt, creating or overwriting it.",
    prompt: "user@linux:~$",
    expected: "echo 'Scan complete' > status.txt",
    variations: ["echo \"Scan complete\" > status.txt", "echo Scan complete > status.txt"],
    explanation: "The echo command outputs text. The > operator redirects it to a file, overwriting existing content. Use >> to append instead."
  },

  /* ══════════════════════════════════════════════════════════
     EASY — LINUX OPERATIONS & NETWORK DISCOVERY  (Q1–Q7)
     ══════════════════════════════════════════════════════════ */

  {
    id: "E-01", difficulty: "easy", category: "Linux Operations",
    type: "command",
    scenario: "A user needs to list all files in the current directory to locate a hidden configuration file. Provide the command.",
    prompt: "user@linux:~$",
    expected: "ls -a",
    variations: ["ls --all", "/bin/ls -a"],
    explanation: "Directory navigation and the ability to view hidden files (prefixed with a dot) are essential for identifying unauthorized configuration changes or hidden malicious scripts."
  },
  {
    id: "E-02", difficulty: "easy", category: "Linux Operations",
    type: "command",
    scenario: "A technician needs to create a new directory named \"Lab_Backups\" to store incident response files. Provide the command.",
    prompt: "user@linux:~$",
    expected: "mkdir Lab_Backups",
    variations: ["/usr/bin/mkdir Lab_Backups"],
    explanation: "Securely segregating incident response data into dedicated directories is a standard procedure to ensure the integrity of evidence and logs."
  },
  {
    id: "E-03", difficulty: "easy", category: "Linux Operations",
    type: "command",
    scenario: "A security audit requires checking which TCP ports are currently open on the local system using a network scanner. Provide the command.",
    prompt: "user@linux:~$",
    expected: "nmap localhost",
    variations: ["nmap 127.0.0.1"],
    explanation: "This command identifies active TCP services such as FTP (21) and Telnet (23). These services are high-risk because they transmit credentials in plaintext, making them vulnerable to MITM attacks."
  },
  {
    id: "E-04", difficulty: "easy", category: "Linux Operations",
    type: "command",
    scenario: "To identify UDP ports such as NTP (123) or ZeroConf (5353) on the local host, administrative privileges are required. Provide the specific command.",
    prompt: "user@linux:~$",
    expected: "sudo nmap -sU localhost",
    variations: ["sudo nmap -sU 127.0.0.1"],
    explanation: "UDP scanning requires root privileges to interact with the network stack. NTP is critical because attackers can alter system time to disrupt authentication and corrupt log chronology."
  },
  {
    id: "E-05", difficulty: "easy", category: "Linux Operations",
    type: "command",
    scenario: "An incident responder needs to view the authentication log file at /var/log/auth.log to check for unauthorized access. Provide the command.",
    prompt: "user@linux:~$",
    expected: "cat /var/log/auth.log",
    variations: ["sudo cat /var/log/auth.log", "tail /var/log/auth.log", "less /var/log/auth.log"],
    explanation: "The auth.log file is a primary source for monitoring user login activity and sudo usage; analyzing it is vital for detecting unauthorized credential use."
  },
  {
    id: "E-06", difficulty: "easy", category: "Linux Operations",
    type: "command",
    scenario: "A security professional needs to check the log of failed login attempts stored in /var/log/btmp. Provide the command to read this binary file.",
    prompt: "user@linux:~$",
    expected: "last -f /var/log/btmp",
    variations: ["sudo last -f /var/log/btmp", "last -f /var/log/btmp -n 10"],
    explanation: "The btmp file is a binary log of failed login attempts. Using the last command with the -f flag allows analysis of brute-force patterns."
  },
  {
    id: "E-07", difficulty: "easy", category: "Linux Operations",
    type: "command",
    scenario: "Following an incident, you need to view successful logins. Provide the command to read the /var/log/wtmp file.",
    prompt: "user@linux:~$",
    expected: "last -f /var/log/wtmp",
    variations: ["last"],
    explanation: "The wtmp log tracks successful logins and system reboots. The last command defaults to wtmp, providing a history of successful access."
  },

  /* ══════════════════════════════════════════════════════════
     EASY — CISCO IOS CONFIGURATION  (Q8–Q14)
     ══════════════════════════════════════════════════════════ */

  {
    id: "E-08", difficulty: "easy", category: "Cisco IOS",
    type: "command",
    scenario: "An administrator needs to enter \"privileged EXEC mode\" to view sensitive system configurations. Provide the command.",
    prompt: "Router>",
    expected: "enable",
    variations: ["en"],
    explanation: "Entering privileged EXEC mode is the first step in administrative validation, granting access to diagnostic and configuration commands."
  },
  {
    id: "E-09", difficulty: "easy", category: "Cisco IOS",
    type: "command",
    scenario: "A technician needs to enter the global configuration mode from the privileged EXEC prompt. Provide the command.",
    prompt: "Router#",
    expected: "configure terminal",
    variations: ["conf t"],
    explanation: "Global configuration mode is where system-wide security policies are applied, such as banner messages or authentication services."
  },
  {
    id: "E-10", difficulty: "easy", category: "Cisco IOS",
    type: "command",
    scenario: "Provide the command to view a brief summary of the status and IP addresses of all interfaces on a Cisco router.",
    prompt: "Router#",
    expected: "show ip interface brief",
    variations: ["sh ip int bri"],
    explanation: "This command provides an immediate snapshot of the network's operational state, verifying that only sanctioned interfaces are up."
  },
  {
    id: "E-11", difficulty: "easy", category: "Cisco IOS",
    type: "command",
    scenario: "An administrator needs to select the first GigabitEthernet interface (0/0) to apply security settings. Provide the command.",
    prompt: "Router(config)#",
    expected: "interface GigabitEthernet 0/0",
    variations: ["int g0/0", "interface g0/0", "int GigabitEthernet 0/0", "interface GigabitEthernet0/0", "int g 0/0"],
    explanation: "Interface-specific configuration is required to apply granular security controls, such as ACLs or port security."
  },
  {
    id: "E-12", difficulty: "easy", category: "Cisco IOS",
    type: "command",
    scenario: "After selecting an interface, the administrator needs to turn it on (enable it). Provide the command.",
    prompt: "Router(config-if)#",
    expected: "no shutdown",
    variations: ["no shut"],
    explanation: "Enabling interfaces is critical for ensuring the availability of network security appliances."
  },
  {
    id: "E-13", difficulty: "easy", category: "Cisco IOS",
    type: "command",
    scenario: "To prevent unauthorized access on an unused port, provide the command to administratively disable a selected interface.",
    prompt: "Router(config-if)#",
    expected: "shutdown",
    variations: ["shut"],
    explanation: "Disabling unused physical ports prevents attackers from gaining network access by plugging a device into an open switch port."
  },
  {
    id: "E-14", difficulty: "easy", category: "Cisco IOS",
    type: "command",
    scenario: "Provide the command to view the current active configuration (running configuration) stored in RAM.",
    prompt: "Router#",
    expected: "show running-config",
    variations: ["sh run", "show run"],
    explanation: "Auditors use this command to verify that the active security posture matches the intended baseline before saving to non-volatile memory."
  },

  /* ══════════════════════════════════════════════════════════
     EASY — CRYPTOGRAPHY & HOST PROTECTION  (Q15–Q19)
     ══════════════════════════════════════════════════════════ */

  {
    id: "E-15", difficulty: "easy", category: "Cryptography",
    type: "command",
    scenario: "A user needs to generate an MD5 hash of a file named \"data.txt\" to verify its integrity. Provide the command.",
    prompt: "user@linux:~$",
    expected: "md5sum data.txt",
    variations: ["md5 data.txt"],
    explanation: "Hashing provides a unique digital fingerprint; if the hash changes, the file has been altered or corrupted."
  },

  /* ══════════════════════════════════════════════════════════
     EASY — STEGANOGRAPHY  (Q20–Q25)
     ══════════════════════════════════════════════════════════ */

  {
    id: "E-20", difficulty: "easy", category: "Steganography",
    type: "command",
    scenario: "A user wants to embed a secret file named \"secret.odt\" into a cover image named \"keyboard.jpg\". Provide the steghide command.",
    prompt: "user@linux:~$",
    expected: "steghide embed -cf keyboard.jpg -ef secret.odt",
    variations: ["steghide embed -ef secret.odt -cf keyboard.jpg"],
    explanation: "The embed function uses the cover file (-cf) to hide the secret embed file (-ef). The carrier appears visually identical to the original."
  },
  {
    id: "E-21", difficulty: "easy", category: "Steganography",
    type: "command",
    scenario: "A security analyst needs to check if a file named \"keyboard.jpg\" contains hidden data without extracting it. Provide the command.",
    prompt: "user@linux:~$",
    expected: "steghide info keyboard.jpg",
    variations: ["/usr/bin/steghide info keyboard.jpg"],
    explanation: "The info command is a non-invasive audit tool. If the file is passphrase-protected, steghide will prompt for it before revealing details."
  },
  {
    id: "E-22", difficulty: "easy", category: "Steganography",
    type: "command",
    scenario: "An operative has received a file \"stego_image.jpg\" and needs to retrieve the hidden file from it. Provide the extraction command.",
    prompt: "user@linux:~$",
    expected: "steghide extract -sf stego_image.jpg",
    variations: ["steghide extract -sf stego_image.jpg -p password"],
    explanation: "The extract function uses the -sf (stego file) flag to target the carrier and retrieve the hidden payload."
  },
  {
    id: "E-25", difficulty: "easy", category: "Steganography",
    type: "command",
    scenario: "A technician needs to hide \"confidential.txt\" inside \"picture.jpg\". Provide the steghide command.",
    prompt: "user@linux:~$",
    expected: "steghide embed -cf picture.jpg -ef confidential.txt",
    variations: ["steghide embed -ef confidential.txt -cf picture.jpg"],
    explanation: "The secret file is designated by the -ef (embed file) flag, integrated into the -cf (cover file) to create the hidden carrier."
  },

  /* ══════════════════════════════════════════════════════════
     HARD — LINUX SYSTEMS & NETWORK DEFENSE  (LNX-01–06)
     ══════════════════════════════════════════════════════════ */

  {
    id: "H-01", difficulty: "hard", category: "Linux Operations",
    type: "command",
    scenario: "You suspect a brute-force authentication attack is in progress. Access the binary log file dedicated to recording failed login attempts to extract attacker IPs.",
    prompt: "user@linux:~$",
    expected: "last -f /var/log/btmp",
    variations: ["sudo last -f /var/log/btmp"],
    explanation: "The /var/log/btmp file stores all failed login attempts. Access requires sudo as security logs are restricted to root for integrity."
  },
  {
    id: "H-02", difficulty: "hard", category: "Linux Operations",
    type: "command",
    scenario: "A security audit reveals that a non-compliant Telnet service is active. Terminate it immediately by name to prevent plaintext credential exposure.",
    prompt: "user@linux:~$",
    expected: "sudo pkill telnetd",
    variations: ["sudo killall telnetd", "sudo systemctl stop telnet"],
    explanation: "Terminating unauthorized processes reduces the active attack surface. Telnet is hazardous because it lacks encryption, making credentials sniffable."
  },
  {
    id: "H-03", difficulty: "hard", category: "Linux Operations",
    type: "command",
    scenario: "You have a system report named report.txt. Filter it to identify any active instances of the Internet Printing Protocol (IPP) on port 631.",
    prompt: "user@linux:~$",
    expected: "grep \"631\" report.txt",
    variations: ["grep -i \"ipp\" report.txt", "cat report.txt | grep 631", "grep 631 report.txt", "grep '631' report.txt"],
    explanation: "The grep utility isolates specific security events within large outputs. Port 631 (IPP) is associated with metadata leakage and DoS vulnerabilities."
  },
  {
    id: "H-04", difficulty: "hard", category: "Linux Operations",
    type: "command",
    scenario: "A vulnerability scan identifies port 23 as open. Configure the Netfilter modules to drop all incoming TCP traffic targeting this port at the kernel level.",
    prompt: "root@linux:~#",
    expected: "iptables -A INPUT -p tcp --dport 23 -j DROP",
    variations: ["sudo iptables -A INPUT -p tcp --dport 23 -j DROP", "iptables -I INPUT -p tcp --dport 23 -j DROP", "sudo iptables -I INPUT -p tcp --dport 23 -j REJECT", "sudo iptables -A INPUT -p tcp --dport 23 -j REJECT"],
    explanation: "iptables provides direct Netfilter access. The -j DROP target silently discards packets, preventing attackers from even establishing a connection."
  },
  {
    id: "H-05", difficulty: "hard", category: "Linux Operations",
    type: "command",
    scenario: "You are auditing for fileless malware or hidden scripts. Examine the /home/user/downloads directory, ensuring all concealed files are visible.",
    prompt: "user@linux:~$",
    expected: "ls -a /home/user/downloads",
    variations: ["ls -la /home/user/downloads", "find /home/user/downloads -name \".*\"", "ls -la /home/user/downloads/"],
    explanation: "Attackers hide scripts by prefixing filenames with a dot. The -a flag forces display of these hidden entries."
  },
  {
    id: "H-06", difficulty: "hard", category: "Linux Operations",
    type: "command",
    scenario: "Generate a report of the system's kernel and architecture details to establish a security baseline, saving the output to system_baseline.txt.",
    prompt: "user@linux:~$",
    expected: "uname -a > system_baseline.txt",
    variations: ["hostnamectl > system_baseline.txt"],
    explanation: "uname -a provides the kernel version and build date for checking against known exploit databases. The > operator saves output to a file."
  },

  /* ══════════════════════════════════════════════════════════
     HARD — CISCO NETWORKING & INFRASTRUCTURE  (CSCO-07–12)
     ══════════════════════════════════════════════════════════ */

  {
    id: "H-07", difficulty: "hard", category: "Cisco IOS",
    type: "command",
    scenario: "You are securing a switch by disabling a physical port that is not in use. Enter interface configuration for FastEthernet 0/1.",
    prompt: "Switch(config)#",
    expected: "interface FastEthernet 0/1",
    variations: ["int fa0/1", "interface fa0/1", "int FastEthernet 0/1", "interface FastEthernet0/1"],
    explanation: "Selecting the interface is the first step before applying the shutdown command to administratively disable it."
  },
  {
    id: "H-07b", difficulty: "hard", category: "Cisco IOS",
    type: "command",
    scenario: "You have selected FastEthernet 0/1 on a switch. Now administratively shut it down to prevent unauthorized physical access.",
    prompt: "Switch(config-if)#",
    expected: "shutdown",
    variations: ["shut"],
    explanation: "The shutdown command disables the port, preventing rogue devices from connecting via an open wall jack."
  },
  {
    id: "H-08", difficulty: "hard", category: "Cisco IOS",
    type: "command",
    scenario: "Create a new VLAN with ID 10 to isolate sensitive data traffic from general user traffic.",
    prompt: "Switch(config)#",
    expected: "vlan 10",
    variations: [],
    explanation: "VLAN creation is the primary mechanism for network segmentation, essential for mitigating VLAN attacks and unauthorized sniffing."
  },
  {
    id: "H-08b", difficulty: "hard", category: "Cisco IOS",
    type: "command",
    scenario: "You have just created VLAN 10. Assign it the name \"Secure_Data\" for administrative clarity.",
    prompt: "Switch(config-vlan)#",
    expected: "name Secure_Data",
    variations: [],
    explanation: "Descriptive VLAN names are vital for administrative clarity during security audits. Proper segmentation keeps sensitive traffic within authorised boundaries."
  },
  {
    id: "H-09", difficulty: "hard", category: "Cisco IOS",
    type: "command",
    scenario: "A risk assessment identifies NTP reflection-based DDoS vulnerability. Implement an extended access list to deny all UDP traffic on port 123.",
    prompt: "Router(config)#",
    expected: "access-list 101 deny udp any any eq 123",
    variations: ["ip access-list extended BLOCK_NTP"],
    explanation: "NTP (UDP 123) is targeted in reflection-based DDoS amplification attacks. This ACL must be applied to an interface to take effect."
  },
  {
    id: "H-10", difficulty: "hard", category: "Cisco IOS",
    type: "command",
    scenario: "During a live audit of a switch, filter the running configuration to display only lines containing the term \"Ethernet\" to verify port assignments.",
    prompt: "Switch#",
    expected: "show running-config | include Ethernet",
    variations: ["sh run | inc Ethernet", "sh run | include Ethernet", "show run | include Ethernet"],
    explanation: "Cisco IOS pipe filters allow analysts to bypass hundreds of irrelevant lines and focus on specific configuration elements."
  },
  {
    id: "H-11", difficulty: "hard", category: "Cisco IOS",
    type: "command",
    scenario: "Set a static route directing all traffic for the 10.0.0.0/24 network to the next-hop gateway at 192.168.1.1.",
    prompt: "Router(config)#",
    expected: "ip route 10.0.0.0 255.255.255.0 192.168.1.1",
    variations: ["ip route 10.0.0.0 255.255.255.0 FastEthernet 0/0"],
    explanation: "Static routing ensures traffic follows predictable paths, reducing reliance on spoofable dynamic routing protocols."
  },
  {
    id: "H-12", difficulty: "hard", category: "Cisco IOS",
    type: "command",
    scenario: "To harden a network device, disable the insecure HTTP web management interface.",
    prompt: "Router(config)#",
    expected: "no ip http server",
    variations: ["no ip http secure-server"],
    explanation: "Disabling unnecessary management services follows the principle of least functionality — removing unneeded attack surface."
  },

  /* ══════════════════════════════════════════════════════════
     HARD — CRYPTOGRAPHY & SECURE DATA TRANSMISSION  (CRYP-13–18)
     ══════════════════════════════════════════════════════════ */

  {
    id: "H-13", difficulty: "hard", category: "Cryptography",
    type: "command",
    scenario: "You are deploying a new server and must secure remote management against MITM attacks. Generate a new set of RSA hostkeys for SSH.",
    prompt: "user@linux:~$",
    expected: "ssh-keygen -t rsa",
    variations: ["ssh-keygen -b 4096 -t rsa", "ssh-keygen -t rsa -b 4096"],
    explanation: "Unique hostkeys let clients verify server identity. Using -b 4096 provides greater resistance against cryptographic attacks."
  },
  {
    id: "H-14", difficulty: "hard", category: "Cryptography",
    type: "command",
    scenario: "Protect a sensitive plaintext file named credentials.txt using symmetric encryption. Provide the GPG command.",
    prompt: "user@linux:~$",
    expected: "gpg -c credentials.txt",
    variations: ["openssl enc -aes-256-cbc -salt -in credentials.txt", "gpg --symmetric credentials.txt"],
    explanation: "GPG symmetric encryption with -c transforms the file into an encrypted blob using a passphrase. Losing the passphrase = permanent data loss."
  },
  {
    id: "H-15", difficulty: "hard", category: "Cryptography",
    type: "command",
    scenario: "To verify software authenticity and boot integrity, check a digital signature file. This is the CLI equivalent of macOS Gatekeeper checks.",
    prompt: "user@linux:~$",
    expected: "gpg --verify software_update.sig",
    variations: [],
    explanation: "Verifying digital signatures ensures software has not been modified since it was signed. A failed verification indicates potential supply-chain compromise."
  },
  {
    id: "H-16", difficulty: "hard", category: "Cryptography",
    type: "command",
    scenario: "Audit the local print service on port 631 to verify it uses proper encryption. Connect using an SSL/TLS diagnostic client.",
    prompt: "user@linux:~$",
    expected: "openssl s_client -connect localhost:631",
    variations: ["nmap --script ssl-enum-ciphers -p 631 localhost"],
    explanation: "openssl s_client performs a diagnostic TLS handshake, allowing inspection of certificates and cipher strength."
  },
  {
    id: "H-17", difficulty: "hard", category: "Cryptography",
    type: "command",
    scenario: "Adhere to least-privilege by restricting the permissions of a private key file named id_rsa. Only the owner should have read and write access.",
    prompt: "user@linux:~$",
    expected: "chmod 600 ~/.ssh/id_rsa",
    variations: ["chmod u=rw,go= ~/.ssh/id_rsa"],
    explanation: "A private key with loose permissions invites account hijacking. SSH refuses to use world-readable keys — 600 is mandatory."
  },
  {
    id: "H-18", difficulty: "hard", category: "Cryptography",
    type: "command",
    scenario: "After a suspected breach, verify that the system password file has not been altered. Generate a SHA-256 hash of /etc/passwd.",
    prompt: "user@linux:~$",
    expected: "sha256sum /etc/passwd",
    variations: ["sha1sum /etc/passwd", "md5sum /etc/passwd"],
    explanation: "SHA-256 hashing produces a unique fingerprint that changes if even one character is modified — a core data-breach countermeasure."
  },

  /* ══════════════════════════════════════════════════════════
     HARD — STEGANOGRAPHY & DATA CONCEALMENT  (STEG-19–24)
     ══════════════════════════════════════════════════════════ */

  {
    id: "H-19", difficulty: "hard", category: "Steganography",
    type: "command",
    scenario: "Use steghide to embed secret.odt into keyboard.jpg with a passphrase and maximum compression (-z 9) to minimise the statistical footprint.",
    prompt: "user@linux:~$",
    expected: "steghide embed -cf keyboard.jpg -ef secret.odt -p \"pass123\" -z 9",
    variations: ["steghide embed --coverfile keyboard.jpg --embedfile secret.odt", "steghide embed -cf keyboard.jpg -ef secret.odt -z 9", "steghide embed -cf keyboard.jpg -ef secret.odt -p pass123 -z 9"],
    explanation: "The -p flag enforces a passphrase for extraction security. The -z 9 compression reduces statistical anomalies in the carrier image."
  },
  {
    id: "H-20", difficulty: "hard", category: "Steganography",
    type: "command",
    scenario: "You've recovered a suspicious file keyboard.jpg. Audit it to check for hidden data and identify the encryption algorithm used — without performing an extraction.",
    prompt: "user@linux:~$",
    expected: "steghide info keyboard.jpg",
    variations: ["steghide info keyboard.jpg -p \"pass123\""],
    explanation: "The info command is the primary non-invasive auditing tool for steganographic detection, revealing metadata about hidden contents."
  },
  {
    id: "H-21", difficulty: "hard", category: "Steganography",
    type: "command",
    scenario: "You have the passphrase for a known stegofile keyboard.jpg. Extract the secret contents and save them as recovered_secret.txt.",
    prompt: "user@linux:~$",
    expected: "steghide extract -sf keyboard.jpg -xf recovered_secret.txt",
    variations: ["steghide extract --stegofile keyboard.jpg"],
    explanation: "The -xf flag saves extracted data to a custom destination without overwriting existing files."
  },
  {
    id: "H-22", difficulty: "hard", category: "Steganography",
    type: "command",
    scenario: "Embed a text file note.txt into a JPEG image image.jpg to demonstrate the versatility of steganographic concealment.",
    prompt: "user@linux:~$",
    expected: "steghide embed -cf image.jpg -ef note.txt",
    variations: ["steghide embed -ef note.txt -cf image.jpg"],
    explanation: "steghide supports various file types within standard image or audio formats. Larger embedded files increase the risk of statistical artefacts."
  },
  {
    id: "H-23", difficulty: "hard", category: "Steganography",
    type: "command",
    scenario: "Embed secret.odt into keyboard.jpg using the Rijndael-256 (AES) encryption algorithm to protect the payload.",
    prompt: "user@linux:~$",
    expected: "steghide embed -cf keyboard.jpg -ef secret.odt -e rijndael-256",
    variations: ["steghide embed -cf keyboard.jpg -ef secret.odt -e blowfish"],
    explanation: "Specifying rijndael-256 creates a dual-layer defense: concealment (steganography) + confidentiality (strong encryption)."
  },
  {
    id: "H-24", difficulty: "hard", category: "Steganography",
    type: "command",
    scenario: "After embedding data, check if the visual or disk properties of keyboard.jpg have changed. Use a command to inspect the exact file size.",
    prompt: "user@linux:~$",
    expected: "ls -l keyboard.jpg",
    variations: ["du -h keyboard.jpg", "stat keyboard.jpg"],
    explanation: "Steghide replaces redundant noise bits rather than appending data, so file size often remains identical — simple checks are insufficient for detection."
  },

  // ── Text Processing & Utilities (Easy) ──
  {
    id: "E-26", difficulty: "easy", category: "Linux Operations",
    type: "command",
    scenario: "You need to read the manual page for the 'chmod' command to understand its options before modifying file permissions.",
    prompt: "user@linux:~$",
    expected: "man chmod",
    variations: ["info chmod"],
    explanation: "The man command displays the full manual page for any installed command — essential for understanding flags and usage before executing critical operations."
  },
  {
    id: "E-27", difficulty: "easy", category: "Linux Operations",
    type: "command",
    scenario: "Print the text 'Scan complete' to the terminal to confirm a script has finished executing.",
    prompt: "user@linux:~$",
    expected: "echo \"Scan complete\"",
    variations: ["echo 'Scan complete'", "echo Scan complete"],
    explanation: "The echo command outputs text to stdout. It is commonly used in scripts for status messages, logging markers, and generating configuration entries."
  },
  {
    id: "E-28", difficulty: "easy", category: "Linux Operations",
    type: "command",
    scenario: "Display the first 20 lines of a large log file /var/log/auth.log to preview authentication events.",
    prompt: "user@linux:~$",
    expected: "head -n 20 /var/log/auth.log",
    variations: ["head -20 /var/log/auth.log"],
    explanation: "The head command shows the beginning of a file. Using -n limits the output to a specific number of lines — useful for previewing large files without loading everything."
  },
  {
    id: "E-29", difficulty: "easy", category: "Linux Operations",
    type: "command",
    scenario: "Display the last 50 lines of the system log /var/log/syslog to check recent events.",
    prompt: "user@linux:~$",
    expected: "tail -n 50 /var/log/syslog",
    variations: ["tail -50 /var/log/syslog"],
    explanation: "The tail command shows the end of a file — the most recent entries in a log. Combined with -f, it can stream live updates for real-time monitoring."
  },
  {
    id: "E-30", difficulty: "easy", category: "Linux Operations",
    type: "command",
    scenario: "Count the total number of lines in the file access.log to establish a baseline for normal log volume.",
    prompt: "user@linux:~$",
    expected: "wc -l access.log",
    variations: ["cat access.log | wc -l"],
    explanation: "wc -l counts lines in a file. Establishing a baseline log line count helps detect anomalies — a sudden spike may indicate a brute-force attack or scanning activity."
  },
  {
    id: "E-31", difficulty: "easy", category: "Linux Operations",
    type: "command",
    scenario: "Verify which binary will execute when you type 'nmap' to ensure it is the legitimate system copy.",
    prompt: "user@linux:~$",
    expected: "which nmap",
    variations: ["whereis nmap", "type nmap"],
    explanation: "The which command reveals the full path of a command. Attackers may place trojanised binaries earlier in PATH — always verify before trusting tool output."
  },
  {
    id: "E-32", difficulty: "easy", category: "Linux Operations",
    type: "command",
    scenario: "View the command history of the current shell session to check what commands were previously run on this system.",
    prompt: "user@linux:~$",
    expected: "history",
    variations: [],
    explanation: "The history command shows previously executed commands. During forensic investigation, this reveals what an attacker did on a compromised system."
  },

  // ── Text Processing & Utilities (Hard) ──
  {
    id: "H-25", difficulty: "hard", category: "Linux Operations",
    type: "command",
    scenario: "Extract only the usernames (first field) from /etc/passwd using the colon delimiter for a user account audit.",
    prompt: "user@linux:~$",
    expected: "cut -d':' -f1 /etc/passwd",
    variations: ["cut -d: -f1 /etc/passwd", "awk -F: '{print $1}' /etc/passwd"],
    explanation: "The cut command extracts specific fields from structured text. /etc/passwd uses colon delimiters — field 1 is the username, which is essential for auditing accounts."
  },
  {
    id: "H-26", difficulty: "hard", category: "Linux Operations",
    type: "command",
    scenario: "Append the text 'PermitRootLogin no' to the SSH configuration file /etc/ssh/sshd_config to disable root login.",
    prompt: "root@linux:~#",
    expected: "echo \"PermitRootLogin no\" >> /etc/ssh/sshd_config",
    variations: ["echo 'PermitRootLogin no' >> /etc/ssh/sshd_config"],
    explanation: "Using echo with >> appends text to a file without overwriting existing content. Disabling root login via SSH is a critical hardening step to prevent brute-force attacks on the root account."
  },
  {
    id: "H-27", difficulty: "hard", category: "Linux Operations",
    type: "command",
    scenario: "Run a system update and simultaneously log all output to a file called update.log while still seeing it on screen.",
    prompt: "root@linux:~#",
    expected: "apt update | tee update.log",
    variations: ["apt update 2>&1 | tee update.log"],
    explanation: "The tee command splits output to both stdout and a file. This is invaluable during incident response — you can document actions live while still monitoring the results."
  },
  {
    id: "H-28", difficulty: "hard", category: "Linux Operations",
    type: "command",
    scenario: "Sort the file ip-list.txt, remove duplicate entries, and save the unique IPs to unique-ips.txt.",
    prompt: "user@linux:~$",
    expected: "sort -u ip-list.txt > unique-ips.txt",
    variations: ["sort ip-list.txt | uniq > unique-ips.txt"],
    explanation: "sort -u sorts and de-duplicates in one step. This is essential for threat analysis — extracting unique attacker IPs from access logs for blocklist creation."
  },

  // ── OpenSSL & Cryptography (Easy) ──
  {
    id: "E-33", difficulty: "easy", category: "Cryptography",
    type: "command",
    scenario: "Use OpenSSL to compute the SHA-256 hash of a file called evidence.img for integrity verification.",
    prompt: "user@linux:~$",
    expected: "openssl dgst -sha256 evidence.img",
    variations: ["sha256sum evidence.img"],
    explanation: "openssl dgst computes cryptographic digests. SHA-256 is the standard for evidence integrity verification — any change to the file produces a completely different hash."
  },
  {
    id: "E-34", difficulty: "easy", category: "Cryptography",
    type: "command",
    scenario: "Generate 32 bytes of cryptographically secure random data in Base64 encoding to create a strong encryption key.",
    prompt: "user@linux:~$",
    expected: "openssl rand -base64 32",
    variations: ["openssl rand -hex 32"],
    explanation: "openssl rand uses the system's cryptographically secure pseudo-random number generator (CSPRNG) to produce unpredictable data suitable for encryption keys, tokens, and passwords."
  },

  // ── OpenSSL & Cryptography (Hard) ──
  {
    id: "H-29", difficulty: "hard", category: "Cryptography",
    type: "command",
    scenario: "Generate a 4096-bit RSA private key and save it to server-key.pem for use in a TLS certificate.",
    prompt: "user@linux:~$",
    expected: "openssl genrsa -out server-key.pem 4096",
    variations: ["openssl genrsa 4096 > server-key.pem"],
    explanation: "openssl genrsa generates RSA key pairs. 4096-bit keys provide strong security for TLS certificates. The private key must be protected with chmod 600."
  },
  {
    id: "H-30", difficulty: "hard", category: "Cryptography",
    type: "command",
    scenario: "Encrypt the file secrets.txt using AES-256-CBC with a salt and save the output to secrets.enc.",
    prompt: "user@linux:~$",
    expected: "openssl enc -aes-256-cbc -salt -in secrets.txt -out secrets.enc",
    variations: ["openssl enc -e -aes-256-cbc -salt -in secrets.txt -out secrets.enc"],
    explanation: "AES-256-CBC is a strong symmetric cipher. The -salt flag adds random bytes to the encryption, preventing rainbow-table attacks against the passphrase."
  },
  {
    id: "H-31", difficulty: "hard", category: "Cryptography",
    type: "command",
    scenario: "Connect to example.com on port 443 using OpenSSL to inspect the TLS certificate chain and cipher negotiation.",
    prompt: "user@linux:~$",
    expected: "openssl s_client -connect example.com:443",
    variations: ["openssl s_client -connect example.com:https"],
    explanation: "openssl s_client performs a diagnostic TLS handshake, showing the certificate chain, protocol version, and negotiated cipher — essential for auditing web service security."
  },
  {
    id: "H-32", difficulty: "hard", category: "Cryptography",
    type: "command",
    scenario: "Inspect the details of an X.509 certificate stored in server-cert.pem, including issuer, validity dates, and key algorithm, without outputting the encoded certificate.",
    prompt: "user@linux:~$",
    expected: "openssl x509 -in server-cert.pem -text -noout",
    variations: ["openssl x509 -text -noout -in server-cert.pem"],
    explanation: "The x509 sub-command reads certificate files. The -text flag shows human-readable details, and -noout suppresses the Base64-encoded certificate output."
  },

  // ── DNS & nslookup (Easy) ──
  {
    id: "E-35", difficulty: "easy", category: "Linux Operations",
    type: "command",
    scenario: "Use nslookup to query the DNS A record for the domain example.com.",
    prompt: "user@linux:~$",
    expected: "nslookup example.com",
    variations: ["dig example.com", "dig +short example.com", "host example.com"],
    explanation: "nslookup queries DNS servers to resolve domain names to IP addresses. It is a fundamental tool for network troubleshooting and detecting DNS hijacking."
  },
  {
    id: "E-36", difficulty: "easy", category: "Linux Operations",
    type: "command",
    scenario: "Query the MX (mail exchange) records for example.com to identify its email servers.",
    prompt: "user@linux:~$",
    expected: "nslookup -type=mx example.com",
    variations: ["dig mx example.com", "dig example.com mx", "nslookup -q=mx example.com"],
    explanation: "MX records indicate which servers handle email for a domain. Attackers may check MX records during reconnaissance to identify email infrastructure for phishing or interception."
  },

  // ── DNS & nslookup (Hard) ──
  {
    id: "H-33", difficulty: "hard", category: "Linux Operations",
    type: "command",
    scenario: "You suspect DNS poisoning on the local resolver. Query example.com using Google's public DNS server (8.8.8.8) to compare results.",
    prompt: "user@linux:~$",
    expected: "nslookup example.com 8.8.8.8",
    variations: ["dig @8.8.8.8 example.com"],
    explanation: "Querying a known-good external DNS server and comparing results with the local resolver can reveal DNS poisoning — if the IPs differ, the local cache may be compromised."
  },
  {
    id: "H-34", difficulty: "hard", category: "Linux Operations",
    type: "command",
    scenario: "Query the TXT records for example.com to check for SPF, DKIM, and DMARC email authentication entries.",
    prompt: "user@linux:~$",
    expected: "nslookup -type=txt example.com",
    variations: ["dig txt example.com", "dig example.com txt", "nslookup -q=txt example.com"],
    explanation: "TXT records contain email authentication policies (SPF, DKIM, DMARC) that prevent domain spoofing. Missing TXT records indicate the domain may be vulnerable to email impersonation."
  },

  // ── Wireshark / tshark (Easy) ──
  {
    id: "E-37", difficulty: "easy", category: "Linux Operations",
    type: "command",
    scenario: "Use tshark (command-line Wireshark) to start a live packet capture on the eth0 interface.",
    prompt: "user@linux:~$",
    expected: "tshark -i eth0",
    variations: ["sudo tshark -i eth0"],
    explanation: "tshark is the terminal-based version of Wireshark. The -i flag specifies the capture interface. It provides the same deep protocol dissection as the GUI version."
  },
  {
    id: "E-38", difficulty: "easy", category: "Linux Operations",
    type: "command",
    scenario: "Read a previously captured PCAP file called traffic.pcap using tshark and apply a display filter to show only DNS traffic.",
    prompt: "user@linux:~$",
    expected: "tshark -r traffic.pcap -Y \"dns\"",
    variations: ["tshark -r traffic.pcap -Y dns"],
    explanation: "The -r flag reads a saved capture file, and -Y applies a Wireshark display filter. Filtering DNS traffic is useful for detecting DNS tunnelling or C2 domain lookups."
  },

  // ── Wireshark / tshark (Hard) ──
  {
    id: "H-35", difficulty: "hard", category: "Linux Operations",
    type: "command",
    scenario: "Use tshark to read capture.pcap and extract only the queried domain names from DNS traffic.",
    prompt: "user@linux:~$",
    expected: "tshark -r capture.pcap -Y \"dns\" -T fields -e dns.qry.name",
    variations: ["tshark -r capture.pcap -Y dns -T fields -e dns.qry.name"],
    explanation: "The -T fields -e dns.qry.name option extracts specific protocol fields. This is invaluable for detecting DNS tunnelling (unusually long subdomain strings) and mapping C2 infrastructure."
  },
  {
    id: "H-36", difficulty: "hard", category: "Linux Operations",
    type: "command",
    scenario: "Capture live traffic on eth0 using tshark but only display HTTP requests to identify web browsing activity.",
    prompt: "user@linux:~$",
    expected: "tshark -i eth0 -Y \"http.request\"",
    variations: ["sudo tshark -i eth0 -Y \"http.request\"", "tshark -i eth0 -Y http.request"],
    explanation: "Filtering for http.request shows only outbound HTTP requests, making it easy to identify which websites are being accessed — useful for detecting data exfiltration via HTTP POST."
  },

  // ── SSH & Telnet ──
  {
    id: "E-39", difficulty: "easy", category: "Linux Operations",
    type: "command",
    scenario: "Connect to a remote server at 192.168.1.50 using SSH with the username 'admin'.",
    prompt: "user@linux:~$",
    expected: "ssh admin@192.168.1.50",
    variations: ["ssh -l admin 192.168.1.50"],
    explanation: "SSH (Secure Shell) establishes an encrypted connection to a remote host. All traffic — including credentials and commands — is protected by strong encryption, unlike Telnet."
  },
  {
    id: "H-37", difficulty: "hard", category: "Linux Operations",
    type: "command",
    scenario: "Connect to a remote server at 10.0.0.5 using SSH with a specific private key file located at ~/.ssh/deploy_key.",
    prompt: "user@linux:~$",
    expected: "ssh -i ~/.ssh/deploy_key user@10.0.0.5",
    variations: ["ssh -i ~/.ssh/deploy_key -l user 10.0.0.5"],
    explanation: "The -i flag specifies a private key file for authentication. Key-based authentication is more secure than passwords and is standard practice for cloud and automated deployments."
  }
];

if (typeof module !== 'undefined') module.exports = cliScenarios;
