#!/usr/bin/env python3
"""Import GTXTA's two timed ElevenLabs source recordings. Requires ffmpeg/ffprobe."""
import json, pathlib, subprocess, tempfile, shutil
ROOT=pathlib.Path(__file__).resolve().parents[1]
VOICE=ROOT/"voice"
def duration(path):
    return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","default=noprint_wrappers=1:nokey=1",str(path)],text=True))
def main():
    plan=json.loads((VOICE/"dialogue-pack-02.json").read_text(encoding="utf-8"))
    sources={k:ROOT/v["filename"] for k,v in plan["sources"].items()}
    missing=[str(p.name) for p in sources.values() if not p.is_file()]
    if missing:
        print("Waiting for source files: "+", ".join(missing));return
    for name,p in sources.items():
        if abs(duration(p)-plan["sources"][name]["duration"])>.35:raise ValueError("Wrong recording: "+p.name)
    clips=[]
    with tempfile.TemporaryDirectory(prefix="gtxta-voice-") as tmp:
        work=pathlib.Path(tmp)
        for scene in plan["scenes"]:
            for line in scene["lines"]:
                p=work/pathlib.Path(line["audioFile"]).name
                n=line["end"]-line["start"]
                if not .4<n<15:raise ValueError("Invalid timing: "+p.name)
                subprocess.run(["ffmpeg","-v","error","-nostdin","-y","-i",str(sources[line["speaker"]]),"-ss",str(line["start"]),"-t",str(n),"-ac","1","-ar","44100","-c:a","libmp3lame","-b:a","96k",str(p)],check=True)
                d=duration(p)
                if abs(d-n)>.15:raise ValueError("Clip duration mismatch: "+p.name)
                subprocess.run(["ffmpeg","-v","error","-i",str(p),"-f","null","-"],check=True)
                clips.append({"file":line["audioFile"],"duration":round(d,3)})
        if len(clips)!=30 or len({x["file"] for x in clips})!=30:raise ValueError("Incomplete pack")
        for p in work.iterdir():shutil.copy2(p,VOICE/p.name)
        (VOICE/"pack-02-ready.json").write_text(json.dumps({"version":2,"count":30,"clips":clips},indent=2)+"\n",encoding="utf-8")
        for p in sources.values():p.unlink()
        print("Verified 30 mission audio clips for 15 missions")
if __name__=="__main__":main()
