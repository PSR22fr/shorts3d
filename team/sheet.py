import glob,sys
from PIL import Image
F=sorted(glob.glob(sys.argv[2]+"/"+sys.argv[3]+"-*.jpg")); W,H,C=200,356,8
S=Image.new("RGB",(C*W,-(-len(F)//C)*H),"white")
for i,f in enumerate(F): S.paste(Image.open(f).convert("RGB").resize((W-2,H-2)),(i%C*W,i//C*H))
S.save(sys.argv[1],quality=88); print(sys.argv[1],len(F),"frames")
