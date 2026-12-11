cd ~/dlg && rm -f *.mp3
U=https://elevenlabsusercontent.com/database/workspace/166a664830b5404189622bbfea37866d/content_generation
d(){ curl -sf -o "$1.mp3" "$U/$2/content.mp3?Expires=1796990400&KeyName=assets-cdn-key-1&Signature=$3" || echo FAIL $1; }
d 1 c8WKqSsUF5NKfcj2b7sQ/LyqZQxgmth63IRkjmp61 z3oSgQ0hGmopxbuBWKWKZ7Io6_0=
d 2 N8dAipplrpCsWoe2jlWj/FMxI2H9thkASPqFx6Kap 8R-w--bZUUNWKVZ_JwpC1NiJobY=
d 3 lYToY5pWQubTv4UqMlZX/ct1pgQryZmVCsX5nrXTL 9lGHVMD1l5jF0jxAlCjZvKoqZdc=
d 4 kEiEKBOQJBURPoosDBvZ/2QVcOLJ0jFsxwjb5nBEL l0qyTCXzgchzlQldNdmvDJCsies=
d 5 Fhui8uksgyDOsJijx7Xr/P2iL4G6m6WqAI6Srq4y8 BuXMCgHR218QtQoi72-SInR5b0U=
d 6 dAD4IWUwaUQpNsKs1oJH/JkhIqZrKQTZX8EUQwWKw bCIXPIH8F770uPpfhS1064cAyzg=
d 7 AVHP9r2Fnoj47tjeqf5x/90fZzbBDHdmODE4d17mC Zf0UwGHOjyfr2HRzcPC4hbpAn-s=
d 8 0xvVSAVYAX5HUiaK5OH1/DXIJHZnjkQcJjcxnqzLA 9aH7wbj0zdljCO2hK7lhC8LQl-4=
d 9 bNj3nFg97FDHghYIPxj4/hNkY9xzp64ljvEidOEwB ZF2jW6NEWzWohCv00CpkHKmr_m4=
ls *.mp3 | wc -l
