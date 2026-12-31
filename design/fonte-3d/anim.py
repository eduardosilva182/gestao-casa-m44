import sys; from pos import clean; from PIL import Image
pre,n,d,out=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
fr=[clean(Image.open(f'out/{pre}_{i:03d}.png'),.05) for i in range(n)]
fr[0].save(f'web/{out}.webp',save_all=True,append_images=fr[1:],duration=d,loop=0,quality=80,method=4,minimize_size=False,kmax=1,allow_mixed=False,background=(0,0,0,0),disposal=2)
