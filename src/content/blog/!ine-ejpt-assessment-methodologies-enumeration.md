---
title: "Assessment Methodologies: Enumeration Course Notes"
excerpt: "The note I take as I watch the Assessment Methodologies: Enumeration course on INE"
date: 2026-07-21
tags:
  - cybersecurity
  - course-notes
---
## Nmap Scripting Engine (NSE)

```
nmap -sV -Pn -sS/sA <IP>
```

Output
```
nmap -sV -sA <IP> -oX output.xml
```

Add workspaces in MSF
```
msf > workspace -a Port_Scan
msf > workspace
```

Import to MSF
```
sudo services postgresql start
msfconsole
msf > db_import output.xml
msf > hosts
msf > services
```

### Port Scanning with Auxiliary Modules

Aux modules: To perform functionality, not exploitation. It can be used for info gath phase and **post-exploitation** phase.

```
msf > db_status
msf > workspace -a Port_Scan
msf > workspace
msf > search portscan
```

Post-exploitation, add found target
```
msf > run autoroute -s <IP>
```