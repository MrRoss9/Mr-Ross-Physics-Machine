import numpy as np, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
plt.rcParams.update({"mathtext.fontset":"stix","font.family":"STIXGeneral","font.size":15})
import os
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),"img")+os.sep
NAVY="#1F2A36"; AMB="#E07A1F"; TEAL="#1F7A70"; GREY="#8A94A0"
def arrow(ax,x0,y0,x1,y1,c,lw=2.6,ls="-"):
    ax.annotate("",xy=(x1,y1),xytext=(x0,y0),arrowprops=dict(arrowstyle="-|>",color=c,lw=lw,ls=ls,mutation_scale=20,shrinkA=0,shrinkB=0))
def fin(fig,ax,name):
    ax.set_aspect("equal"); ax.axis("off"); fig.savefig(OUT+name,dpi=200,bbox_inches="tight",transparent=False,facecolor="white"); plt.close(fig)

# 1 components
fig,ax=plt.subplots(figsize=(5.2,3.6))
th=np.radians(35); L=4; x,y=L*np.cos(th),L*np.sin(th)
arrow(ax,0,0,x,y,NAVY,3.2); arrow(ax,0,0,x,0,AMB,2.6); arrow(ax,x,0,x,y,TEAL,2.6)
a=np.linspace(0,th,30); ax.plot(0.9*np.cos(a),0.9*np.sin(a),color=GREY,lw=1.5)
ax.text(1.05,0.22,r"$\theta$",fontsize=17)
ax.text(x/2-0.55,y/2+0.35,r"$\vec{v}$",fontsize=20,color=NAVY)
ax.text(x/2-0.3,-0.45,r"$v_H = v\,\cos\,\theta$",fontsize=15,color=AMB)
ax.text(x+0.12,y/2-0.1,r"$v_V = v\,\sin\,\theta$",fontsize=15,color=TEAL)
ax.set_xlim(-0.3,6.2); ax.set_ylim(-0.8,2.7); fin(fig,ax,"components.png")

# 2 right-angle addition (plane)
fig,ax=plt.subplots(figsize=(4.2,4.4))
arrow(ax,0,0,0,4.4,NAVY); arrow(ax,0,4.4,1.6,4.4,AMB); arrow(ax,0,0,1.6,4.4,TEAL,3,"--")
ax.text(-1.95,-0.25,"not to scale",fontsize=15,color=GREY)
ax.text(-1.95,2.0,"220 m s$^{-1}$\nnorth",fontsize=17,color=NAVY)
ax.text(0.05,4.6,"35.0 m s$^{-1}$ east",fontsize=17,color=AMB)
ax.text(0.95,1.8,"resultant",fontsize=17,color=TEAL)
a=np.linspace(np.pi/2,np.arctan2(4.4,1.6),20); ax.plot(0.9*np.cos(a),0.9*np.sin(a),color=GREY,lw=1.5)
ax.text(0.15,1.0,r"$\theta$",fontsize=15)
ax.set_xlim(-2.0,2.9); ax.set_ylim(-0.4,5.2); fin(fig,ax,"plane.png")

# 3 subtraction (car corner)
fig,ax=plt.subplots(figsize=(5.6,5.6))
arrow(ax,0,5.6,2.5,5.6,NAVY); ax.text(0.0,5.85,r"$\vec{v}_0$ = 15.0 m s$^{-1}$ E",fontsize=17,color=NAVY)
arrow(ax,4.2,4.6,4.2,7.1,AMB); ax.text(2.6,7.3,r"$\vec{v}$ = 15.0 m s$^{-1}$ N",fontsize=17,color=AMB)
ox=3.4
arrow(ax,ox,0,ox,2.5,AMB); arrow(ax,ox,2.5,ox-2.5,2.5,NAVY); arrow(ax,ox,0,ox-2.5,2.5,TEAL,3,"--")
ax.text(ox+0.15,1.0,r"$\vec{v}$",fontsize=17,color=AMB); ax.text(ox-1.6,2.75,r"$-\vec{v}_0$",fontsize=17,color=NAVY)
ax.text(ox-2.6,0.9,r"$\Delta\vec{v}$",fontsize=17,color=TEAL)
ax.text(0.2,-0.6,r"$\Delta\vec{v} = \vec{v} + (-\vec{v}_0)$",fontsize=17)
ax.plot([-0.2,5.4],[3.8,3.8],color=GREY,lw=0.8,ls=":")
ax.set_xlim(-0.3,5.5); ax.set_ylim(-0.9,7.7); fin(fig,ax,"subtraction.png")

# 4 vertical throw
fig,ax=plt.subplots(figsize=(5.2,4.6))
pts=[(0,0,"+14.0"),(0,3.4,"+7.0"),(1.6,5.0,"0"),(3.2,3.4,"−7.0"),(3.2,0,"−14.0")]
for i,(x,y,v) in enumerate(pts):
    ax.add_patch(plt.Circle((x,y),0.22,color=NAVY))
    vv=float(v.replace("−","-").replace("+",""))
    if vv!=0: arrow(ax,x+0.4,y,x+0.4,y+vv*0.11,AMB)
    arrow(ax,x-0.4,y,x-0.4,y-0.9,TEAL,2)
    ax.text(x+0.6,y-0.15,f"{v}",fontsize=17,color=AMB)
ax.text(-0.6,-2.35,"going up",fontsize=17,color=NAVY); ax.text(2.4,-2.35,"coming down",fontsize=17,color=NAVY)
ax.text(-0.9,6.5,"velocity (m s$^{-1}$, up positive)",color=AMB,fontsize=17); ax.text(-0.9,6.0,r"acceleration $\vec{g}$, always down",color=TEAL,fontsize=17)
ax.set_xlim(-1.0,4.9); ax.set_ylim(-2.7,6.9); fin(fig,ax,"vertical.png")

# trajectory
g=9.8; v0=12; th=np.radians(55); vh=v0*np.cos(th); vvv=v0*np.sin(th); T=2*vvv/g
t=np.linspace(0,T,200); X=vh*t; Y=vvv*t-0.5*g*t**2
tp=[0,T*0.22,T/2,T*0.78,T*0.98]; labels="ABCDE"
def traj(name,vectors):
    fig,ax=plt.subplots(figsize=(7,3.9))
    ax.plot(X,Y,color=GREY,lw=2,ls="--"); ax.plot([-0.5,X[-1]+1.2],[0,0],color=NAVY,lw=1.5)
    for L_,tt in zip(labels,tp):
        x,y=vh*tt,vvv*tt-0.5*g*tt**2; ax.add_patch(plt.Circle((x,y),0.17,color=NAVY,zorder=5))
        ax.text(x-0.15,y+0.35 if L_!="C" else y+0.35,L_,fontsize=16,fontweight="bold",color=NAVY)
        if vectors:
            vy=vvv-g*tt; s=0.17
            arrow(ax,x,y,x+vh*s,y+vy*s,AMB); arrow(ax,x,y,x,y-1.3,TEAL,2.2)
    if vectors:
        ax.text(X[-1]-3.6,5.2,"velocity $\\vec{v}$",color=AMB,fontsize=17); ax.text(X[-1]-3.6,4.5,"acceleration $\\vec{a}$ = $\\vec{g}$",color=TEAL,fontsize=17)
    ax.set_xlim(-0.8,X[-1]+1.4); ax.set_ylim(-1.8,6.2); fin(fig,ax,name)
traj("trajectory_blank.png",False); traj("trajectory_vectors.png",True)

# strobe
fig,ax=plt.subplots(figsize=(5.0,5.4))
H=2.0; vhs=2.0; dt=0.1
for k in range(7):
    tt=k*dt; y=H-0.5*g*tt**2
    ax.plot([-0.3,1.55],[y,y],color=GREY,lw=0.7,ls=":")
    ax.add_patch(plt.Circle((0,y),0.05,color=TEAL,zorder=4)); ax.add_patch(plt.Circle((0.2+vhs*tt,y),0.05,color=AMB,zorder=4))
for k in range(0,7): ax.plot([0.2+vhs*k*dt]*2,[-0.05,2.08],color=GREY,lw=0.7,ls=":")
ax.text(-0.25,2.15,"dropped",color=TEAL,fontsize=17); ax.text(0.35,2.15,"launched horizontally",color=AMB,fontsize=17)
ax.text(-0.25,-0.2,"Images taken every 0.10 s",fontsize=16,color=NAVY)
ax.set_xlim(-0.35,1.6); ax.set_ylim(-0.3,2.3); fin(fig,ax,"strobe.png")

# monkey hunter
fig,ax=plt.subplots(figsize=(6.4,3.6))
mx,my=8,4.5; ax.plot([0,mx],[0,my],color=GREY,lw=1.5,ls="--")
v0=13; th=np.arctan2(my,mx); tt=np.linspace(0,mx/(v0*np.cos(th)),100)
ax.plot(v0*np.cos(th)*tt,v0*np.sin(th)*tt-0.5*g*tt**2,color=AMB,lw=2.2)
thit=tt[-1]; drop=0.5*g*thit**2
ax.add_patch(plt.Circle((mx,my),0.25,color=NAVY)); ax.add_patch(plt.Circle((mx,my-drop),0.25,color=NAVY,alpha=0.45))
arrow(ax,mx+0.5,my,mx+0.5,my-drop,TEAL,2)
ax.text(mx+0.65,my-drop/2-0.2,"monkey falls",fontsize=16,color=TEAL)
ax.text(2.2,2.3,"line of aim",fontsize=16,color=GREY,rotation=np.degrees(th)*0.9)
ax.text(3.3,0.9,"dart's path",fontsize=16,color=AMB)
ax.add_patch(plt.Rectangle((-0.3,-0.2),0.6,0.4,color=NAVY))
ax.set_xlim(-0.6,10.6); ax.set_ylim(-0.4,5.2); fin(fig,ax,"monkey.png")
# L04 horizontal launch
fig,ax=plt.subplots(figsize=(7.2,4.0))
H=3.0; vh=5.5; T=np.sqrt(2*H/g); tt=np.linspace(0,T,120); R=vh*T
ax.add_patch(plt.Rectangle((-1.0,0),1.0,H,color="#C8D2DB",zorder=1))
ax.plot([-1.0,R+0.8],[0,0],color=NAVY,lw=1.5)
ax.plot(vh*tt,H-0.5*g*tt**2,color=GREY,lw=2,ls="--")
for k in range(6):
    t_=k*T/5; ax.add_patch(plt.Circle((vh*t_,H-0.5*g*t_**2),0.08,color=NAVY,zorder=5))
arrow(ax,0,H,1.3,H,AMB); ax.text(0.1,H+0.2,r"$v_H$, constant",fontsize=18,color=AMB)
xa=vh*T*0.5; ya=H-0.5*g*(T*0.5)**2
arrow(ax,xa+1.0,ya+0.3,xa+1.0,ya-0.6,TEAL,2.2); ax.text(xa+1.15,ya-0.3,r"$\vec{a}=\vec{g}$, down",fontsize=18,color=TEAL)
ax.annotate("",xy=(-1.2,0),xytext=(-1.2,H),arrowprops=dict(arrowstyle="<|-|>",color=NAVY,lw=1.5))
ax.text(-3.3,H/2-0.1,"height\n(vertical\ndisplacement)",fontsize=17,color=NAVY)
ax.annotate("",xy=(R,-0.3),xytext=(0,-0.3),arrowprops=dict(arrowstyle="<|-|>",color=NAVY,lw=1.5))
ax.text(R/2-1.9,-0.75,"range (horizontal displacement)",fontsize=17,color=NAVY)
ax.set_xlim(-3.4,R+0.9); ax.set_ylim(-1.0,H+0.6); fin(fig,ax,"horizontal_launch.png")

# L04 sign conventions
fig,axs=plt.subplots(1,2,figsize=(6.4,3.8))
for ax,(title,up) in zip(axs,[("Up as positive",True),("Down as positive",False)]):
    ax.add_patch(plt.Rectangle((-0.6,0),0.6,2.4,color="#C8D2DB"))
    tt=np.linspace(0,1,50); ax.plot(1.4*tt,2.4-2.4*tt**2,color=GREY,lw=2,ls="--")
    ax.plot([-0.6,2.0],[0,0],color=NAVY,lw=1.2)
    if up: arrow(ax,2.15,0.6,2.15,1.6,AMB); ax.text(2.25,1.0,"+",fontsize=22,color=AMB)
    else: arrow(ax,2.15,1.6,2.15,0.6,AMB); ax.text(2.25,1.0,"+",fontsize=22,color=AMB)
    ax.text(-0.6,2.75,title,fontsize=21,color=NAVY,fontweight="bold")
    ax.text(-0.6,-0.55,(r"$a$ = −9.80 m s$^{-2}$" if up else r"$a$ = +9.80 m s$^{-2}$"),fontsize=20,color=TEAL)
    ax.text(-0.6,-1.15,(r"$s$ = −height" if up else r"$s$ = +height"),fontsize=20,color=NAVY)
    ax.set_xlim(-0.7,2.7); ax.set_ylim(-1.5,3.1); ax.set_aspect("equal"); ax.axis("off")
fig.savefig(OUT+"conventions.png",dpi=200,bbox_inches="tight",facecolor="white"); plt.close(fig)

# L01 one-dimensional addition on a number line (east positive). Fonts sized for a 4 in slide image.
fig,ax=plt.subplots(figsize=(6.4,3.6))
ax.plot([-22,32],[0,0],color=NAVY,lw=1.5)
for k in range(-20,31,5):
    ax.plot([k,k],[-0.3,0.3],color=NAVY,lw=1.2 if k%10==0 else 0.8)
    if k%10==0: ax.text(k,-1.15,("+" if k>0 else "−" if k<0 else "")+str(abs(k)),ha="center",fontsize=21,color=NAVY)
ax.text(32,-2.15,"position (m)",ha="right",fontsize=20,color=NAVY)
arrow(ax,22,4.6,32,4.6,AMB,2.2); ax.text(32,5.25,"east is positive",ha="right",fontsize=21,color=AMB)
arrow(ax,0,1.4,25,1.4,NAVY); ax.text(0.5,1.75,"+25.0 m (east)",fontsize=22,color=NAVY)
arrow(ax,25,3.2,-15,3.2,AMB); ax.text(-15,3.55,"−40.0 m (west)",fontsize=22,color=AMB)
arrow(ax,0,-3.1,-15,-3.1,TEAL,3,"--"); ax.text(-21.5,-4.5,"resultant: 15.0 m west (−15.0 m)",fontsize=22,color=TEAL)
ax.plot([0,0],[-3.1,1.4],color=GREY,lw=0.8,ls=":"); ax.plot([25,25],[1.4,3.2],color=GREY,lw=0.8,ls=":"); ax.plot([-15,-15],[-3.1,3.2],color=GREY,lw=0.8,ls=":")
ax.text(-0.6,0.45,"start",ha="right",fontsize=18,color=GREY)
ax.set_xlim(-23,33); ax.set_ylim(-4.9,6.6); ax.set_aspect("auto"); ax.axis("off")
fig.savefig(OUT+"number_line.png",dpi=200,bbox_inches="tight",facecolor="white"); plt.close(fig)
# L01 components when the angle is given from the vertical (phi)
fig,ax=plt.subplots(figsize=(5.2,4.4))
ph=np.radians(30); L=4; x,y=L*np.sin(ph),L*np.cos(ph)
arrow(ax,0,0,0,y,TEAL,2.6); arrow(ax,0,y,x,y,AMB,2.6); arrow(ax,0,0,x,y,NAVY,3.2)
a=np.linspace(np.pi/2,np.pi/2-ph,30); ax.plot(1.1*np.cos(a),1.1*np.sin(a),color=GREY,lw=1.5)
ax.text(0.2,1.3,r"$\varphi$",fontsize=19)
ax.text(x/2+0.25,y/2-0.45,r"$\vec{v}$",fontsize=20,color=NAVY)
ax.text(-0.3,y+0.3,r"$v_H = v\,\sin\,\varphi$",fontsize=16,color=AMB)
ax.text(-2.75,y/2,r"$v_V = v\,\cos\,\varphi$",fontsize=16,color=TEAL)
ax.text(-2.75,-0.75,r"$\varphi$ measured from the vertical",fontsize=15,color=NAVY)
ax.set_xlim(-2.8,3.4); ax.set_ylim(-1.0,y+1.0); fin(fig,ax,"components_vertical.png")

# L02 car: velocity-time graph, gradient = acceleration, area = displacement
fig,ax=plt.subplots(figsize=(5.6,4.2))
T,V0,V1=6.00,12.0,27.0
ax.fill_between([0,T],[V0,V1],0,color="#E3F0EE")
ax.plot([0,T],[V0,V1],color=NAVY,lw=3)
ax.plot([0,T,T],[V0,V0,V1],color=AMB,lw=2,ls="--")
ax.text(T*0.6,V0+0.8,"Δ$t$ = 6.00 s",ha="center",fontsize=20,color=AMB)
ax.text(T+0.15,(V0+V1)/2-2.5,"Δ$v$ =\n15.0\nm s$^{-1}$",fontsize=20,color=AMB,linespacing=1.15)
ax.text(0.2,30.0,"gradient = $a$ = Δ$v$ ⁄ Δ$t$\n= 2.50 m s$^{-2}$",fontsize=20,color=AMB,linespacing=1.15)
ax.text(T/2,0.8,"area = displacement $s$\n= ½(12.0 + 27.0)(6.00)\n= 117 m",ha="center",fontsize=19,color=TEAL,linespacing=1.1)
ax.set_xlim(0,8.2); ax.set_ylim(0,37)
ax.set_xticks([0,2,4,6]); ax.set_yticks([0,12,27]); ax.tick_params(labelsize=18)
for sp in ["top","right"]: ax.spines[sp].set_visible(False)
ax.set_xlabel("time $t$ (s)",fontsize=20,color=NAVY); ax.set_ylabel("velocity $v$ (m s$^{-1}$)",fontsize=20,color=NAVY)
fig.savefig(OUT+"car_vt.png",dpi=200,bbox_inches="tight",facecolor="white"); plt.close(fig)

# L02 stone dropped from a bridge (up positive)
fig,ax=plt.subplots(figsize=(5.6,3.8))
H=5.0
ax.add_patch(plt.Rectangle((-2.6,H),3.0,0.35,color="#C8D2DB")); ax.text(-2.55,H+0.55,"bridge",fontsize=20,color=NAVY)
ax.add_patch(plt.Rectangle((-2.6,-0.8),7.2,0.8,color="#E3F0EE")); ax.text(-2.5,-0.6,"water",fontsize=20,color=TEAL)
ax.plot([0.7,0.7],[H+0.15,0.15],"o",ms=11,color=NAVY,zorder=5)
ax.plot([0.7,0.7],[H,0.3],color=GREY,lw=1.5,ls="--")
ax.text(0.95,H-0.05,"$v_0$ = 0,  $t$ = 0",fontsize=20,color=NAVY)
ax.annotate("",xy=(0.2,0.05),xytext=(0.2,H),arrowprops=dict(arrowstyle="-|>",color=NAVY,lw=1.8,mutation_scale=20))
ax.text(-2.65,H/2,"$s$ = −28.2 m",fontsize=21,color=NAVY)
arrow(ax,1.1,1.0,1.1,-0.3,TEAL,2.6); ax.text(1.35,0.3,"$v$ = −23.5 m s$^{-1}$\n(23.5 m s$^{-1}$ down)\n$t$ = 2.40 s",fontsize=20,color=TEAL,linespacing=1.15)
arrow(ax,4.1,2.9,4.1,4.1,AMB); ax.text(3.65,4.3,"+ up",fontsize=22,color=AMB)
ax.set_xlim(-2.7,4.7); ax.set_ylim(-0.9,H+1.0); ax.set_aspect("auto"); ax.axis("off")
fig.savefig(OUT+"bridge.png",dpi=200,bbox_inches="tight",facecolor="white"); plt.close(fig)

# L03 predict: two-ball set-up at the table edge (no paths, nothing that gives the answer)
fig,ax=plt.subplots(figsize=(4.6,2.6))
H=2.0
ax.add_patch(plt.Rectangle((-2.4,0),2.4,H,color="#C8D2DB")); ax.plot([-2.6,3.0],[0,0],color=NAVY,lw=1.5)
ax.add_patch(plt.Circle((-0.2,H+0.2),0.2,color=AMB,zorder=5)); arrow(ax,0.1,H+0.2,1.1,H+0.2,AMB)
ax.add_patch(plt.Circle((1.9,H+0.2),0.2,color=TEAL,zorder=5))
ax.plot([-0.4,2.5],[H+0.2,H+0.2],color=GREY,lw=0.8,ls=":")
ax.text(-0.85,H+0.6,"Ball 2",fontsize=22,color=AMB); ax.text(1.45,H+0.6,"Ball 1",fontsize=22,color=TEAL)
ax.set_xlim(-2.6,3.0); ax.set_ylim(-0.2,H+1.2); fin(fig,ax,"two_balls_setup.png")

# L03 two motions, one time: launched at 4.00 m s^-1, images every 0.100 s
fig,ax=plt.subplots(figsize=(5.6,3.9))
vH=4.00
ts=[0,0.100,0.200,0.300,0.400]
ax.add_patch(plt.Rectangle((-0.5,-1.0),0.5,1.0,color="#C8D2DB"))
for t_ in ts:
    x_,y_=vH*t_,-0.5*g*t_**2
    ax.add_patch(plt.Circle((x_,y_),0.03,color=NAVY,zorder=5))
    lab=f"{t_:.3f} s" if t_ else "0 s"
    if abs(t_-0.2)<1e-9: ax.text(x_-0.06,y_-0.12,lab,ha="right",fontsize=18,color=NAVY)
    else: ax.text(x_+0.05,y_+0.04,lab,fontsize=18,color=NAVY)
arrow(ax,0,0.22,0.35,0.22,AMB,2.2); ax.text(-0.05,0.3,"4.00 m s$^{-1}$",fontsize=20,color=AMB)
x2,y2=vH*0.2,-0.5*g*0.2**2
ax.plot([0,x2+0.2],[0,0],color=GREY,lw=0.8,ls=":"); ax.plot([x2,x2],[y2,-0.6],color=GREY,lw=0.8,ls=":")
ax.annotate("",xy=(x2,-0.6),xytext=(0,-0.6),arrowprops=dict(arrowstyle="<|-|>",color=AMB,lw=1.6))
ax.text(0.03,-0.78,"horizontal: 0.800 m",fontsize=20,color=AMB)
ax.annotate("",xy=(x2+0.15,y2),xytext=(x2+0.15,0),arrowprops=dict(arrowstyle="<|-|>",color=TEAL,lw=1.6))
ax.plot([x2,x2+0.2],[y2,y2],color=GREY,lw=0.8,ls=":")
ax.text(x2+0.25,-0.2,"vertical:\n0.196 m below",fontsize=20,color=TEAL,linespacing=1.1)
ax.text(-0.45,-1.2,"Images every 0.100 s",fontsize=18,color=GREY)
ax.set_xlim(-0.55,2.25); ax.set_ylim(-1.25,0.55); fin(fig,ax,"two_motions.png")
print("done")
