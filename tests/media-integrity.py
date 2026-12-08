import json, subprocess, pathlib, concurrent.futures
root=pathlib.Path(__file__).resolve().parents[1]
load=lambda p:json.loads((root/p).read_text())
videos=load("scenes/clips.json")["clips"]
voices=load("voice/pack-01-ready.json")["clips"]+load("voice/pack-02-ready.json")["clips"]
scenes=load("voice/dialogue-pack-01.json")["scenes"]+load("voice/dialogue-pack-02.json")["scenes"]
assert len(videos)==55 and len(voices)==115
assert {x["trigger"]["beforeMission"] for x in scenes if "beforeMission" in x["trigger"]}==set(range(1,21))
assert {l["audioFile"] for x in scenes for l in x["lines"]}=={x["file"] for x in voices}
def check(x):
 p=root/x["file"]
 info=json.loads(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration:stream=codec_type,codec_name,width,height","-of","json",str(p)]))
 dur=float(info["format"]["duration"])
 assert abs(dur-x["duration"])<max(.25,x["duration"]*.03),(x["file"],dur,x["duration"])
 stream=next(s for s in info["streams"] if s["codec_type"]==("video" if p.suffix==".mp4" else "audio"))
 assert stream["codec_name"]==("h264" if p.suffix==".mp4" else "mp3"),x["file"]
 subprocess.run(["ffmpeg","-v","error","-xerror","-threads","1","-i",str(p),"-f","null","-"],check=True)
 return p.name
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
 for name in ex.map(check,videos+voices):print("PASS",name,flush=True)
print("PASS all 55 MP4 and 115 MP3 files fully decoded; mission dialogue coverage 20/20.")
