import json,numpy as np,jinhead as h
for r in range(8):
    im=h.load(h.A+f"jin-atk-{r}-v1.webp");H=np.array([h.head(im,c) for c in h.J['a'][r]]);bx=np.array([[c[4],c[5]] for c in h.J['a'][r]])
    print(r,"T",[int(t) for t in H[:,1]]);print("  cx",[int(t) for t in H[:,0]]);print("  top",[int(t) for t in bx[:,1]])
