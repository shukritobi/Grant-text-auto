#!/usr/bin/env python3
"""Optimize registered GTXTA cinematics and integrate complete Batch 06.
Run from the repo root with ffmpeg and ffprobe installed. No network needed.
Source MP4s are replaced only after all validation succeeds. Git preserves originals.
"""
from pathlib import Path
import json, subprocess, tempfile, shutil, zipfile, re, sys, os
from concurrent.futures import ThreadPoolExecutor
ROOT=Path(__file__).resolve().parents[1]
DIR=ROOT/"scenes"/"clips"
MAN=ROOT/"scenes"/"clips.json"
EXPECTED={f"m{m:02d}-intro.mp4" for m in (8,9,10,11)}
for m in (8,10):
    EXPECTED.update(f"m{m:02d}-c{c}-r.mp4" for c in (1,2,3))
for m in (9,11):
    EXPECTED.update(f"m{m:02d}-c{c}-{s}.mp4" for c in (1,2,3) for s in ("s","f"))
ARCHIVE=ROOT/"GTXTA-Batch-06-Pixel-22-Videos.zip"
def probe(p):
    raw=subprocess.check_output(["ffprobe","-v","error","-show_entries","stream=codec_type,codec_name,width,height,r_frame_rate:format=duration","-of","json",str(p)],text=True)
    v=json.loads(raw); st=next(x for x in v["streams"] if x["codec_type"]=="video")
    return float(v["format"]["duration"]),st,any(x["codec_type"]=="audio" for x in v["streams"])
def optimize(item):
    name,src,dst=item
    dur,v,a=probe(src)
    if v.get("width")==480 and v.get("height")==270 and v.get("codec_name")=="h264" and v.get("r_frame_rate")=="24/1" and not a and src.stat().st_size<dur*120000:
        shutil.copy2(src,dst)
    else:
        subprocess.run(["ffmpeg","-nostdin","-v","error","-y","-i",str(src),"-vf","fps=24,scale=480:270:force_original_aspect_ratio=decrease:flags=area,pad=480:270:(ow-iw)/2:(oh-ih)/2,setsar=1","-c:v","libx264","-preset","fast","-crf","25","-pix_fmt","yuv420p","-an","-movflags","+faststart","-threads","2",str(dst)],check=True)
    nd,nv,na=probe(dst)
    if abs(nd-dur)>.15 or (nv["width"],nv["height"])!=(480,270) or nv["codec_name"]!="h264" or na or nv.get("r_frame_rate")!="24/1":
        raise ValueError(f"Validation failed: {name}, {dur}, {nd}")
    print(f"{name}: {src.stat().st_size:,} -> {dst.stat().st_size:,} bytes, {nd:.2f}s",flush=True)
    return name,nd
def main():
    data=json.loads(MAN.read_text(encoding="utf-8"))
    original={x["id"]:x for x in data["clips"]}
    inputs={}
    for x in original.values():
        p=ROOT/x["file"]
        if p.parent!=DIR or not p.is_file(): raise ValueError(f"Missing registered video {p}")
        inputs[p.name]=p
    with tempfile.TemporaryDirectory(prefix="gtxta-pixel-") as temp:
        work=Path(temp); incoming=work/"incoming"; incoming.mkdir(); output=work/"output"; output.mkdir()
        root_files={p.name:p for p in ROOT.glob("m*.mp4") if p.name in EXPECTED}
        if ARCHIVE.is_file():
            with zipfile.ZipFile(ARCHIVE) as z:
                members=[i for i in z.infolist() if not i.is_dir()]
                names=[Path(i.filename).name for i in members]
                if set(names)!=EXPECTED or len(names)!=len(EXPECTED): raise ValueError("Unexpected Batch 06 archive contents")
                for info,name in zip(members,names):
                    if info.file_size>25_000_000: raise ValueError("Unexpected large file")
                    dest=incoming/name
                    with z.open(info) as r,dest.open("wb") as w: shutil.copyfileobj(r,w)
                    root_files.setdefault(name,dest)
        for name in EXPECTED:
            if name not in root_files and (DIR/name).is_file(): root_files[name]=DIR/name
        if root_files and set(root_files)!=EXPECTED:
            raise ValueError("Incomplete Batch 06; missing "+", ".join(sorted(EXPECTED-set(root_files))))
        inputs.update(root_files)
        if "--require-batch06" in sys.argv and not EXPECTED.issubset(inputs):raise ValueError("Batch 06 missing")
        before=sum(p.stat().st_size for p in inputs.values())
        with ThreadPoolExecutor(max_workers=min(4,os.cpu_count() or 2)) as pool:
            durations=dict(pool.map(optimize,[(name,src,output/name) for name,src in sorted(inputs.items())]))
        after=sum(p.stat().st_size for p in output.iterdir())
        # Update media and manifest only after every encode passed checks.
        for name in inputs: shutil.copy2(output/name,DIR/name)
        for name,dur in durations.items():
            ident=Path(name).stem.upper()
            entry=original.setdefault(ident,{"id":ident,"file":"scenes/clips/"+name})
            entry["duration"]=round(dur,3)
        data["clips"]=sorted(original.values(),key=lambda x:(x["id"][:3],x["id"].endswith("INTRO")==False,x["id"]))
        data["instructions"]="Registered local MP4s only; unregistered outcomes use the normal fallback. Handheld pixel edition: 480x270, 24fps, H.264."
        MAN.write_text(json.dumps(data,indent=2)+"\n",encoding="utf-8")
        for name in EXPECTED:
            p=ROOT/name
            if p.is_file():p.unlink()
        if ARCHIVE.is_file():ARCHIVE.unlink()
        print(f"Verified {len(data['clips'])} registered cinematics: {before:,} -> {after:,} bytes")
if __name__=="__main__":main()
