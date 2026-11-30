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
print("done")
