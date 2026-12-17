import numpy as n
from PIL import Image
import sys
N=int(sys.argv[1])
pixels=n.zeros((N,N,4),n.uint8)
for top in range(0,N,100):
 y,x=n.mgrid[top:min(N,top+100),0:N].astype(float)
 x=(x+.5-N/2)/(N/2-2); y=-(y+.5-N/2)/(N/2-2)
 r=n.hypot(x,y);z=n.sqrt(n.maximum(1-r**2,0))
 def v(a):return n.array(a)[None,None,:]
 def s(q):return q[:,:,None]
 def mix(a,b,t):return a+s(n.clip(t,0,1))*(b-a)
 def g(t,w):return n.exp(-(t/w)**2)
 def band(t,lo,hi,w=0.01):return (n.tanh((t-lo)/w)-n.tanh((t-hi)/w))*.5
 def phong(lon,lat,width):return g(n.hypot(x-lon,y-lat),width)
 c=mix(v([13,29,181]),v([57,135,255]),(y+.6)*.67-x*.18)
 c=mix(c,v([23,10,121]),phong(.46,-.24,.57)*.96)
 # refracted blue caustics in the glass
 for k,(ang,phase,sat,col,b) in enumerate([(.46,-.25,.42,[0,222,255],-1),(-.6,.42,.72,[156,113,255],1),(.58,.5,.78,[177,247,255],1),(.38,-.70,.92,[71,250,255],-1),(-.96,-.72,.62,[210,165,255],-1)]):
  u=x*n.cos(ang)+y*n.sin(ang);w=y*n.cos(ang)-x*n.sin(ang)
  d=(w-phase+b*.30*z-b*.33*n.sin(2.6*u+.36+k)*(.4+z*.76))*b
  m=sat*(.9-.29*z)*(1-g(u,.56)*.6)
  c=mix(c,v(col),m*(g(d,.13)+.27*g(d,.3)+.46*g(d-.01,.012))*(.3+.7*band(d,-.02,1,.022)))
  for j in range(4):
   c+=s(g(d+.03+j*.02,.002+j*.0007)*m*.22)*v(col)
  c=mix(c,v([2,19,160]),g(d+.07,.055)*m*.50)
 # rim refraction / colored dispersion
 c=mix(c,v([204,242,255]),g(r-.938,.068)*(.44+.34*n.sin(5*x-6*y)))
 c+=s(g(r-.949,.007))*v([40,34,15])
 c=mix(c,v([22,61,220]),g(r-.989,.016)*.86)
 c+=s(g(r-.997,.004))*v([124,110,55])
 # studio reflection on sphere
 rx=2*x*z;ry=2*y*z; rz=2*z*z-1
 def lamp(a,b,wi,he,tilt):
  ca,sa=n.cos(a),n.sin(a);cb,sb=n.cos(b),n.sin(b)
  U=rx*ca-rz*sa;F=rx*sa+rz*ca;V=ry*cb-F*sb;front=ry*sb+F*cb
  u=U*n.cos(tilt)+V*n.sin(tilt);w=V*n.cos(tilt)-U*n.sin(tilt)
  return n.where(front>0,n.exp(-((u/wi)**4+(w/he)**4)),0)
 c+=s(lamp(-1.17,.92,.64,.175,-.5)*.46+lamp(-1.17,.92,.58,.095,-.5)*.35+lamp(-1.34,.75,.54,.017,-.39)*.35+lamp(2.5,.35,.08,.7,-.22)*.83+lamp(2.1,.3,.036,.48,-.2)*.47+lamp(-2.3,-.64,.57,.045,.85)*.74+phong(-.59,.59,.35)*.37+phong(.44,-.76,.24)*.22)*v([227,251,255])
 c+=s(g(r-.981,.009)*(.6+n.sin(x*9+y*5))**2)*v([58,55,28])
 c+=s(n.random.default_rng(top).normal(0,1,x.shape))
 pixels[top:top+len(x),:,:3]=n.clip(c,0,255)
 pixels[top:top+len(x),:,3]=n.clip((1-r)*N/2+.5,0,1)*255
im=Image.fromarray(pixels);im.save('lens.webp',quality=96,method=6)
