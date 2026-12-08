cd ~/dlg && rm -f *.mp3
d(){ curl -sf -o "$1.mp3" "https://elevenlabsusercontent.com/database/workspace/166a664830b5404189622bbfea37866d/content_generation/$2/content.mp3?Expires=1796760000&KeyName=assets-cdn-key-1&Signature=$3" || echo FAIL $1; }
d 1 7yjghvjXf2sTPoPEvayp/HHfnsda3gztjeukoMFHR rEGlRNJUBqHQlgu3mm8TT0SbjKc=
d 2 njbxdhC2VEj463s40Mni/SmrDNFKVbgNEDMuRqiPf AD95BJL3dgziZRbrfj-5JRdTR30=
d 3 LuCk4ypennCvZeZhsG2p/kDSc2ozSWVrv2mYpfDUG V90_IMVV7XgsUGyBPwsKI2ARM1M=
d 4 ybBl9bLxh3rBej0daPEL/YaZowtO9uOAqPH1xrZfl 0yp4RyX8GYFnRowtrcgOPPVFsaI=
d 5 Lp6f77w42JWaQ4XLMSAI/stqVwFHoUN2hZYEQwOVL 5xsWMaGajItfZxE4DnKH-TGNQXA=
d 6 lBS6iN1h1TNvkAQy0wre/YCuuaRtmV0Tef5T33JGZ uUJwohOxjMhr3UKdlesf3-drxSY=
d 7 OA1QxCP59rT7n8dJCZ40/tpPbR7Lj4Bm8rvtof32i uTTWvKg-ar03xuSuyIJl6JL5me0=
d 8 Yd3nPbX4Ze7JcPboHbJI/bD63zZot3RmYEFkmbBW2 a2MGDemAq9BoLXKNLWSsURPiW_U=
d 9 8lJ8bKvYN4G5hglKlloj/VSlfQXmDR9JdC0mnLQ27 7ZCcIrVOnWIGymfmJEtAj8bdAXk=
ls *.mp3 | wc -l
