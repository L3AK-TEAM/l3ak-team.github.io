---
author: Qurti and FaustHacks
cat: misc
date: 2026-12-05
title: Pls Call Me
chal: PlsCallMe
event: Lake CTF 2026 Qualifiers
blurb: Extracting a Hidden Flag from a Voice Call Capture.
---

![image](https://i.imgur.com/svD4JpL.png)


A challenge that was a full-on rollercoaster of emotions. Huge thanks to the author, while this was painful, it was also extremely fun!


From:
![image](https://i.imgur.com/vVZyVxq.png)


To:
![image](https://i.imgur.com/P1KQ92f.png)



![image](https://i.imgur.com/fSttDQE.png)



Author of the challenge: MartinWho

---


This challenge required us to investigate a .pcap capture, from there get two audio files to examine.

We're given the following information about the challenge we're about to tackle:
```
I heard that you guys really liked SMS so I thought we could have a small call to debrief?
```


### Initial thoughts
Since the handout provided us with a pcap file, we immediately started from wireshark. We identified what appeared to be RTP/RTCP traffic; and at first glance we thought it was encrypted but upon realizing it had ealg(encryption algorithm)=null we realized it's not encrypted. We then proceeded to extract RTP streams by
going to `edit > preferences > protocols > ESP` and picking attempt to detect/decode NULL encrypted ESP payloads!
![image](https://i.imgur.com/cEf9n5J.png)



Next we filter by the SSRC identifiers, this allows us to get two different RTP streams (Although this alone won't be enough, more on that later).

```
first SSRC: 0x858f1589
second SSRC: 0xcfb8c617
```

Wireshark filters

```
rtp.p_type == 106 && rtp.ssrc ==0x858f1589
```
![image](https://i.imgur.com/T1L8EnS.png)


```
rtp.p_type == 106 && rtp.ssrc ==0xcfb8c617
```
![image](https://i.imgur.com/CoxHAVK.png)


After extracting them we used this [tool](https://github.com/old6ix/EVS_codec) to get the .wav file so we could listen to it.

```
./build/EVS_dec -VOIP_hf_only=0 16 ../part1.rtp part1.pcm
then: ffmpeg -f s16le -ar 16000 -ac 1 -i part1.pcm part1.wav
```




Audio 1: This contains the voice call itself.


Audio 2: This contains keypresses and background noise (We didn't know this until a couple of hours later).

- At first we thought that audio file 2 was useless and purely contained background noise, as it sounded like wind when amplified and slowed down. (This was a big oversight, that came to bite us later).


We kept on listening to the audio and slowly making progress on the confidence of what we're hearing as the flag. After lots of tweaking we were really confident about our flag yet it was incorrect, so we knew what we were hearing ~~is~~ *should be* correct but we're still missing something... 


### The numbers, Mason… what do they mean?

After we started closely inspecting the other RTP stream we realized  that it does in fact contain DTMF payload (DTMF payloads represent the keypad button presses).
![image](https://i.imgur.com/LmmD731.png)

This was around the time we also were able to make sense of the start of the audio that was previously really hard and glitched to hear. We were confident that it was telling us instructions for the first + second parts of the flag: `flag is the following in all caps, followed by the sequence of digits pressed during the call with a final bracket at the end`.


![image](https://i.imgur.com/txM0yZi.png)



### Extracting the second part of the flag from the DTMF payload

We have two RTP types as we know from earlier: 96 and 106
![image](https://i.imgur.com/0h5pSM2.png)

We set `rtp.p_type == 96 && udp.srcport == 56756 &&rtp.marker == 1`.
That gave us 12 packets to work with.
We could then go to RFC packet details, add event ID as a column
then put it in order to get the correct numbers!
![image](https://i.imgur.com/YIVMU1C.png)


```
ip.addr==192.168.101.3 && udp.port==50018 && ip.addr==192.168.101.200 && udp.port==56756 && rtp.p_type == 96
```
![image](https://i.imgur.com/sxnMUNX.png)


![image](https://i.imgur.com/TlgKk8e.png)















![image](https://i.imgur.com/bZeP93j.png)
- We also had the funny idea that maybe we need to call the number. Spoiler: This was a complete red herring but I had to include it.
![image](https://i.imgur.com/w60cP4F.png)






### Evolution of the flag over time
- Since guesses weren't limited and only a small rate limit existed, we kept on guessing. Here's the evolution of the flag:
It gets better and better as we mess with the audio file using audacity, capcut and random niche tools from github that seemed to work but some might've been placebo.. Also numbers we got from the second part as mentioned above.


![image](https://i.imgur.com/czh9HIY.png)
- First attempt at getting the flag once we had the audio file.

![image](https://i.imgur.com/jHWsj3C.png)
- First full flag attempt.




Some of our honorable attempts from start to end (Sorted from oldest to newest):
- Thank you [Beano](https://github.com/Beano0) for writing these <3
```
EPFL{10E0EL-YL-TL-WR1T3-IT-TNWN}
EPFL{1-E0LE-YL-TL-WR1T3-IT-TNWN}
EPFL{1-E0LE-YLY-TL-WR1T3-IT-DWN}
EPFL{1-E0LE-YLU-TL-WR1T3-IT-TDWN}
EPFL{1-E0LE-YLU-TL-WR1T3-IT-TODWN}
EPFL{1-A0LE-YOU-2-WR1TE-IT-DOWN}
EPFL{1-E0LE-YOU-2-WR1T3-IT-DOWN}
EPFL{1-T0LD-YOU-2-WR1T3-IT-DOWN}
EPFL{1-E0LE-YOU-2-WR1T3-IT-TNWN}
EPFL{1_T0LD_YOU_2_WR1T3_IT_DOWN}
EPFL{1-T0LD-YOU-2-WR1T3-IT-DOWN}
EPFL{1-T0LD-YOU-2-WR1T3-IT-DOWN}
EPFL{1-T0LE-YLU-TL-WR1T3-IT-TDWN}
EPFL{1-T0LD-YOU-TO-WR1T3-IT-DOWN}
EPFL{1-T0LE-YLU-2-WR1T3-IT-TDOWN}
EPFL{1-T0LD-YLU-2-WR1T3-IT-DWN}
EPFL[1-T0LD-YOU-2-WR1T3-IT-DOWN]
EPFL{1-T0LD-YOU-2-WR1T3-IT-2FWN}
EPFL{EL[1-T0LD-YOU-TO-WR1T3-IT-TLWN}
EPFL{EL{1-T0LD-YOU-TO-WR1T3-IT-TLWN}
EPFL{1-T0LD-YOU-TO-WR1T3-1T-D0WN}
EPFL{1-T0LD-YOU-TO-WR1T3-IT-DOWN263917133799}
EPFL{1-T0LD-YOU-TO-WR1T3-IT-DOWN-1337}
EPFL{1-T0LD-YOU-TO-WR1T3-IT-D0WN-17-1337-99}
EPFL{1-T0LD-YOU-TO-WR1T3-IT-TLWN}
EPFL{EL[1-T0LD-YOU-TO-WR1T3-IT-TLWN263917133799}
EPFL{1-T0LD-YOU-TO-WR1T3-IT-TLWN17133799}
EPFL{1-T0LD-YOU-TO-WR1T3-IT-DOWN 263917133799}
EPFL{1-T0LD-YOU-TO-WR1T3-IT-DOWN26173}
EPFL{1-T0LD-YOU-TO-WR1T3-IT-DOWN2617}
EPFL{I-T0LD-YOU-TO-WR1T3-IT-DOWN263917133799}
```

![image](https://i.imgur.com/nOhlrPd.png)


The actual *correct* flag which had a typo by the author was finally guessed by [Dashell](https://github.com/DashellF)!
```
EPFL{I-T0LD-YOU-TO-WR1T3-IT-DOWN263917133799}
```
![image](https://i.imgur.com/C9IcLmt.png)


![image](https://i.imgur.com/qYAP2GK.png)



Hours earlier we already had it but without the typo.
![image](https://i.imgur.com/ME2XNGQ.png)


And a wise man already told us:
![image](https://i.imgur.com/Y51VqPu.png)












