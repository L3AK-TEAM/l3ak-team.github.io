---
authors: Qurti, Wok
date: 2026-11-29
title: Tsundere RAT
event: Threat Hunting
blurb: Reversing Tsundere RAT MaaS & uncovering the C2 panel's functionality
---

### What happened!
What started as weak obfuscation, and something I thought to be sloppy and simple, turned out to be way more complex of a chain than I thought.
 

In late October of 2026 we investigated a suspicious Minecraft Client.


**Important context:**
*A friend of mine works in marketing / does ads for a lot of MC hacked clients / cheats etc, hes known to review those and make videos on it. He received a request for client review, he was sketched out and sent us the sample!*

Immediately after throwing the sample to jd-gui I was able to  pretty confidently say there's no client, simple string concatenation is what the threat actors went with for the first loader's protection.. 
![jdgui](https://i.imgur.com/8gGMqQf.png)

Important for context & note this: While this attack used a jar file they had support for LOTS of other files and a services to backdoor custom ones. More on that later but keep that in mind.
    
    

### Attack Chain
![attack-chain](https://i.imgur.com/yDkbriA.png)


    
    
    
    
## Stage 1 - Jar File
1. Mod is ran by victim
2. Mod checks if you have a mods folder, more than 2 processors and if you have more than 100gb on disk, if any of these fail, it silently exits
3. mod sleeps for about 22 seconds  (Short VM box analysis evasion attempt?)

-# Important for context, if the batch file is ran alone it won't do anything as it's looking for a certain env key, it simply enumerates system otherwise and looks benign
## Stage 2 - Batch Files
4. Extracts a random string from assets, this is then ran `cmd.exe /c payload.cmd` (A valid batch file)
5. once that happens xor each byte inside it with hardcoded 0x72
6. drop another payload msvcr.cmd and run that which in return
7. drops yet another .bat and runs that in memory which murders AMSI (Using corruption technique that seems to work pretty well)
8. Establishes persistence via registry run key (This means the batch file containing AMSI bypass will run on every login)
   ![image](https://i.imgur.com/cGTtKEj.png)
![image](https://i.imgur.com/hnlZCIb.jpeg)

## Stage 3 - In-memory execution of C# binary 
8. Once scanner is faulted it uses AES/gzip for payload extraction ![image](https://i.imgur.com/EMgQixk.png)
9. constructs a C# binary in memory and runs it + performs UAC bypass
10. C# binary contains code which will first check IP and contains 3 xored dlls in its manifest resources along with a 32 byte xor key
![dlls](https://i.imgur.com/Hcfzth4.png)
11.  Establishes persistence once again, this time for another bat file it drops and runs via a task that's randomly named
![task-rando](https://i.imgur.com/XaF2BAO.png)

13. Hides it's own CLI activity by looking for strings and mapping to PIDs that match CLIs
14. Performs browser stealing + crypto ![image](https://i.imgur.com/pKGozKy.png)
15. Establishes a secure TLS tunnel and reflectively loads everything (whatever plugins configured, and has support for operator to select more) from their authenticated site + posts our stolen data to C2  
![image](https://i.imgur.com/hRYvwS9.png)
![tls](https://i.imgur.com/CESmBHM.png)





## Investigating the C2 panel & Network Connections


Snippet of the nmap scan results on C2 IP:
```
Open 45.141.117.158:80
Open 45.141.117.158:135
Open 45.141.117.158:5357
Open 45.141.117.158:5985
Open 45.141.117.158:10000
Open 45.141.117.158:10001
Open 45.141.117.158:10002
Open 45.141.117.158:10004
Open 45.141.117.158:10005
Open 45.141.117.158:10006
Open 45.141.117.158:10007
Open 45.141.117.158:10008
Open 45.141.117.158:10009
Open 45.141.117.158:10011
Open 45.141.117.158:10010
Open 45.141.117.158:10012
Open 45.141.117.158:10013
Open 45.141.117.158:10014
Open 45.141.117.158:10015
Open 45.141.117.158:10016
Open 45.141.117.158:10017
Open 45.141.117.158:10018
Open 45.141.117.158:10019
Open 45.141.117.158:10020
Open 45.141.117.158:10021
Open 45.141.117.158:10022
Open 45.141.117.158:10023
Open 45.141.117.158:10024
Open 45.141.117.158:10026
Open 45.141.117.158:10027
Open 45.141.117.158:10028
Open 45.141.117.158:10029
Open 45.141.117.158:10030
Open 45.141.117.158:10031
Open 45.141.117.158:10033
Open 45.141.117.158:10032
Open 45.141.117.158:10034
Open 45.141.117.158:10036
Open 45.141.117.158:10037
Open 45.141.117.158:10035
Open 45.141.117.158:10038
Open 45.141.117.158:10039
Open 45.141.117.158:10043
Open 45.141.117.158:10040
Open 45.141.117.158:10042
Open 45.141.117.158:10041
Open 45.141.117.158:10044
Open 45.141.117.158:10048
Open 45.141.117.158:10046
Open 45.141.117.158:10045
Open 45.141.117.158:10049
Open 45.141.117.158:10047
Open 45.141.117.158:10056
Open 45.141.117.158:10057
Open 45.141.117.158:10058
Open 45.141.117.158:10059
Open 45.141.117.158:10060
Open 45.141.117.158:10061
Open 45.141.117.158:10062
Open 45.141.117.158:10063
Open 45.141.117.158:10064
Open 45.141.117.158:10065
Open 45.141.117.158:10066
Open 45.141.117.158:10067
Open 45.141.117.158:10068
Open 45.141.117.158:10069
Open 45.141.117.158:10070
Open 45.141.117.158:10071
Open 45.141.117.158:10073
Open 45.141.117.158:10074
Open 45.141.117.158:10075
Open 45.141.117.158:10076
Open 45.141.117.158:10077
Open 45.141.117.158:10078
Open 45.141.117.158:10079
Open 45.141.117.158:10083
Open 45.141.117.158:10080
Open 45.141.117.158:10081
Open 45.141.117.158:10085
Open 45.141.117.158:10082
Open 45.141.117.158:10084
Open 45.141.117.158:10086
Open 45.141.117.158:10087
Open 45.141.117.158:10088
Open 45.141.117.158:10090
Open 45.141.117.158:10089
Open 45.141.117.158:10091
Open 45.141.117.158:10092
Open 45.141.117.158:10093
Open 45.141.117.158:10094
Open 45.141.117.158:10095
Open 45.141.117.158:10096
Open 45.141.117.158:10099
Open 45.141.117.158:10100
Open 45.141.117.158:10101
Open 45.141.117.158:10103
Open 45.141.117.158:10102
Open 45.141.117.158:10104
Open 45.141.117.158:10105
Open 45.141.117.158:10106
Open 45.141.117.158:10107
Open 45.141.117.158:10108
Open 45.141.117.158:10109
Open 45.141.117.158:10110
Open 45.141.117.158:10111
Open 45.141.117.158:10112
Open 45.141.117.158:10113
Open 45.141.117.158:10114
Open 45.141.117.158:10115
Open 45.141.117.158:10119
Open 45.141.117.158:10120
Open 45.141.117.158:10121
Open 45.141.117.158:10122
Open 45.141.117.158:10123
Open 45.141.117.158:10125
Open 45.141.117.158:10124
Open 45.141.117.158:10126
Open 45.141.117.158:10130
Open 45.141.117.158:10131
Open 45.141.117.158:10128
Open 45.141.117.158:10127
Open 45.141.117.158:10132
Open 45.141.117.158:10136
Open 45.141.117.158:10129
Open 45.141.117.158:10137
Open 45.141.117.158:10134
Open 45.141.117.158:10135
Open 45.141.117.158:10140
Open 45.141.117.158:10133
Open 45.141.117.158:10138
Open 45.141.117.158:10139
Open 45.141.117.158:10141
Open 45.141.117.158:10142
Open 45.141.117.158:10143
Open 45.141.117.158:10147
Open 45.141.117.158:10148
Open 45.141.117.158:10146
Open 45.141.117.158:10145
Open 45.141.117.158:10144
Open 45.141.117.158:10150
Open 45.141.117.158:10149
Open 45.141.117.158:10154
Open 45.141.117.158:10151
Open 45.141.117.158:10152
Open 45.141.117.158:10155
Open 45.141.117.158:10153
Open 45.141.117.158:10157
Open 45.141.117.158:10156
Open 45.141.117.158:10158
Open 45.141.117.158:10160
Open 45.141.117.158:10159
Open 45.141.117.158:10162
Open 45.141.117.158:10161
Open 45.141.117.158:47001
Open 45.141.117.158:49664
Open 45.141.117.158:49665
Open 45.141.117.158:49667
Open 45.141.117.158:49666
Open 45.141.117.158:49668
Open 45.141.117.158:49669
Open 45.141.117.158:49748
Open 45.141.117.158:55495
and a lot more
```

This MaaS clearly has lots of victims as each assigned port is a victim.. 



While running the loader we notice an interesting ASN 
![lain](https://i.imgur.com/nWjNlcW.png)

![virustotal](https://i.imgur.com/xmFoiXb.png)

Virustotal connected files of the stage 1 loader
![stage1-exe](https://i.imgur.com/53KFrT7.png)




![webstream](https://i.imgur.com/4LoknV7.png)

IP The malware contacts to is 45.141.117.158

When visiting this we're greeted with a login panel 
![login](https://i.imgur.com/8F4hPPw.png)


After signing up we can see the C2 & Developers credits 

![c2-creds](https://i.imgur.com/MQyAhNn.png)




In the C2 we can see all sorts of methods they offer, here we see the one used against us (Bat2jar) but also others such as an .exe and fake Roblox Xeno executor.

![methods](https://i.imgur.com/esOiYYg.png)



Further looking into this we notice that each victim is assigned their own Port in our case we got the 10162!
![connect](https://i.imgur.com/26rracg.png)





### Beta Access to a Bootkit!

Enumerating the C2 panel we discover that lots of the code is simply client-side protected, meaning we're able to dump a lot of juicy details. This lead us to discovering that they're also offering bootkit capabilities!

![bootkit](https://i.imgur.com/LdTvaZe.png)






Important note: each victim is then provided it's own port 



Payloads etc: hxx://limewire[.]com/d/XMVUj #pgM5ybzBKy    - (Defanged, contains malware OBVIOUSLY) 


Virustotal scan for standalone extracted C# implant : https://www.virustotal.com/gui/file/9621420a8c7c7dfb6d137091cc9bf6df3dd9c228ca5d0dc56b1ff9bb5735f661/detection


Anyrun scan for running said loader : 
https://app.any.run/tasks/500dc538-40bb-4e82-836d-f2afc572db80

Tsundere Java Dropper
https://bazaar.abuse.ch/sample/12e302222255e4826de2cf32e66c4fe02196b48055f7b3dc25212e3f3ce69fb3/

Tsundere RAT stage 1 loader
https://bazaar.abuse.ch/sample/9621420a8c7c7dfb6d137091cc9bf6df3dd9c228ca5d0dc56b1ff9bb5735f661/



### C2 IP & Network IOCs

```
lain.45.141.117.158[.]aluy.net 
45[.]141.117.158
http://45[.]141.117.158/reviews.json - TA info here & reviews
http://tsundere[.]live
http://proxy[.]tsundere[.]live
http://tsundere[.]live/careers/index
```

Endpoints revealing functionality
```
/admin
/admin/
/admin/clipper
/admin/dashboard
/admin/stealer
/admin/users
/admin/verify-pin
/api
/api/bat2exe/convert
/api/bat2jar/convert
/api/binder/build
/api/browserproxy/
/api/checker/discord
/api/checker/roblox
/api/checker/steam
/api/spreader/discord-proxy
/api/xeno/build
/apps/exodus
/apps/mullvad
/audio
/auth/login
/auth/logout
/auth/me
/auth/refresh
/auth/register
/auth/verify-2fa
/browser
/builder
/build/queue
/chat
/clients
/clipboard
/clipper
/code-exec
/dashboard
/download-exec
/features
/features/
/file-manager
/hubs/clients
/hvnc
/keylogger
/login
/messagebox
/microphone
/negotiate
/passwords
/plan
/plugins
```


### Tsundere RAT's own advertisement?
![tsu](https://i.imgur.com/gouLLmd.png)






### OSINT on TAs 
```
https://tsundere.live/
https://www.tiktok.com/@tsundererat
https://t.me/tsundererat
https://discord[.]gg/mfunrb7Udm
https://t.me/auris
https://www.youtube.com/@xworm5.6
```

![tele](https://i.imgur.com/S72Wg8h.png)


![ascii](https://i.imgur.com/iIoSzb8.png)

![ascii2](https://i.imgur.com/glNWVCz.png)



❤️

Thanks for reading this L3AK Threat Hunting Blog!

