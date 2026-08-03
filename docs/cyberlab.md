# Home CyberLab

Enterprise-style virtual lab, built in VMware Workstation.

## Planned stack
- pfSense (gateway, splitting LAN / DMZ)
- Active Directory Domain Controller (DC01)
- LAN clients: Windows 10 ×2, Windows 11, Ubuntu Server, Ubuntu Desktop
- Kali Linux (offensive)
- Wazuh (SIEM/EDR) + Security Onion (network detection)
- DMZ: OWASP Juice Shop, DVWA (exposed vulnerable web apps)

## Build order
1. Core network: pfSense + Active Directory
2. File server
3. Attack VM(s)
4. Vulnerable target VMs
5. SIEM stack (last — needs the rest running to have logs to collect)

## Status
In progress. See the diagram in [`assets/lab/CyberLab.svg`](../assets/lab/CyberLab.svg) for the target end-state architecture — update the per-component status here as each piece comes online.

*Status: living document.*
