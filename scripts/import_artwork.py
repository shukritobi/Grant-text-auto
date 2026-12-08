import hashlib,json,zipfile,pathlib,re,sys,tempfile,shutil
ROOT=pathlib.Path(__file__).resolve().parents[1]
ARCH=ROOT/"GTXTA-Optimized-Artwork-318.zip"
def main():
 if not ARCH.exists(): print("No archive");return
 expected={f"artwork/{cat}/{stem}-{i:02d}.webp" for cat,stem,n in [("armor","armor",6),("crew","crew",18),("districts","district",6),("heists","heist",12),("market","market",3),("properties","property",60),("vehicles","vehicle",4),("weapons","weapon",5)] for i in range(n)}
 expected|={f"artwork/encounters/{cat}{i}.webp" for cat in ("help","romance","mystery","money","chase","clue","weird","risk") for i in range(25)}
 expected|={f"artwork/ui/{s}.webp" for s in ("campaign-complete","empire-overview","result-failure","result-success")}
 with zipfile.ZipFile(ARCH) as z:
  names=[x.filename for x in z.infolist() if not x.is_dir()]
  assert len(names)==319 and set(names)==expected|{"artwork/manifest.json"}, "Unexpected archive paths"
  m=json.loads(z.read("artwork/manifest.json")); assert m["count"]==318 and len(m["assets"])==318
  assert {a["path"] for a in m["assets"]}==expected
  with tempfile.TemporaryDirectory() as tmp:
   stage=pathlib.Path(tmp)
   for a in m["assets"]:
    name=a["path"]; data=z.read(name)
    assert len(data)==a["bytes"] and hashlib.sha256(data).hexdigest()==a["sha256"],name
    assert data[:4]==b"RIFF" and data[8:12]==b"WEBP",name
    dst=stage/name;dst.parent.mkdir(parents=True,exist_ok=True);dst.write_bytes(data)
   (stage/"artwork/manifest.json").write_bytes(z.read("artwork/manifest.json"))
   shutil.copytree(stage/"artwork",ROOT/"artwork",dirs_exist_ok=True)
 ARCH.unlink(); print("Verified and imported 318 artwork assets")
if __name__=="__main__":main()
