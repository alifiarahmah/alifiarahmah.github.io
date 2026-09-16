---
title: RatCTF - Loophole Challenge Walkthrough
excerpt: A simple writeup on solving Loophole Challenge on RatCTF
date: 2026-08-28
tags:
  - cybersecurity
  - challenges
---
```
nmap -sV -p 22,80 139.144.167.52
Starting Nmap 7.99 ( https://nmap.org ) at 2026-08-30 10:48 -0400
Nmap scan report for 139.144.167.52
Host is up (0.062s latency).

PORT   STATE SERVICE VERSION
22/tcp open  ssh     OpenSSH 9.2p1 Debian 2+deb12u10 (protocol 2.0)
80/tcp open  http    Apache httpd 2.4.67 ((Debian))
Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel

Service detection performed. Please report any incorrect results at https://nmap.org/submit/ .
Nmap done: 1 IP address (1 host up) scanned in 10.10 seconds
```

![[ratctf-loophone-walkthrough.png]]

![[ratctf-loophone-walkthrough-1.png]]

![[ratctf-loophone-walkthrough-2.png]]

![[ratctf-loophone-walkthrough-3.png]]

As this is a PHP web application, we can assume it is stored in default directory, `/var/www/html`, and then the page parameter is served in `/var/www/html/pages/<page>.php`. If there is path traversal, then we can check it by finding `/etc/passwd`. So, we need to backtrack 3x then go to `/etc/passwd`, by `../../../etc/passwd`

![[ratctf-loophone-walkthrough-4.png]]

From this, we can see a user named `webdev` in `webdev:x:1000:1000::/home/webdev:/bin/bash`. After this, we can get the user flag!

![[ratctf-loophone-walkthrough-5.png]]

But wait, how to get the initial foothold? Oh, let's see SSH

## Initial Foothold