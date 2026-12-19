import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
const stage=document.getElementById('stage');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
try{
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.8));
renderer.shadowMap.enabled=true;renderer.domElement.id='gl3d4';
const st=document.createElement('style');
st.textContent='#gl3d,#gl3d2,#gl3d3{display:none!important}#gl3d4{position:absolute;inset:0;z-index:6;width:100%!important;height:100%!important;display:block;cursor:grab;touch-action:none;background:radial-gradient(ellipse at 50% 25%,#0b2a52 0%,#04142e 55%,#000415 100%)}.camUI{position:absolute;left:12px;top:12px;z-index:9;display:flex;gap:6px;flex-wrap:wrap}.camUI button{background:rgba(4,18,38,.88);color:#eaf6ff;border:1px solid rgba(103,232,249,.6);border-radius:999px;padding:7px 13px;font-weight:700;cursor:pointer}.camUI button:hover{background:#0e3a5f}.explode{position:absolute;left:12px;bottom:12px;z-index:9;background:rgba(4,18,38,.88);color:#eaf6ff;border:1px solid rgba(103,232,249,.6);border-radius:999px;padding:7px 13px;font-weight:700;display:flex;gap:8px;align-items:center}.mini3d{width:100%;height:128px;display:block;border-radius:14px;background:radial-gradient(ellipse at 50% 30%,#0b2a52,#000415)}@media(max-width:720px){.stage{aspect-ratio:4/3.6!important}.camUI button{padding:5px 9px;font-size:12px}}';
document.head.appendChild(st);
stage.classList.add('webgl');stage.appendChild(renderer.domElement);
let info=document.querySelector('.nodeInfo');setInterval(function(){document.querySelectorAll('.nodeInfo').forEach(function(el,i){if(i>0)el.remove();});},1200);
if(!info){info=document.createElement('div');info.className='nodeInfo';stage.appendChild(info);}
info.innerHTML='<b>Smart Irrigation — immersive 3D GitDiagram</b><br>Drag to orbit all sides. Scroll to zoom. Double-click a node to focus. Hover or tap nodes for explicit info. Use Front, Top, Side, Orbit, Tour and the Exploded slider.';
const ui=document.createElement('div');ui.className='camUI';
['Front','Top','Side','Orbit','Tour'].forEach(function(v){const b=document.createElement('button');b.type='button';b.textContent=v;b.dataset.view=v;ui.appendChild(b);});
stage.appendChild(ui);
const ex=document.createElement('label');ex.className='explode';ex.innerHTML='Exploded <input type="range" min="0" max="100" value="0" aria-label="Exploded view">';stage.appendChild(ex);
const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x061a38,0.014);
const camera=new THREE.PerspectiveCamera(46,16/9,0.1,160);camera.position.set(22,16,28);
const controls=new OrbitControls(camera,renderer.domElement);
controls.target.set(0,1.2,0);controls.enableDamping=true;controls.minDistance=7;controls.maxDistance=38;controls.maxPolarAngle=1.52;
scene.add(new THREE.AmbientLight(0xbfd9ff,0.9));
const sun=new THREE.DirectionalLight(0xfff2cc,2.8);sun.position.set(9,14,7);sun.castShadow=true;scene.add(sun);
const cyan=new THREE.PointLight(0x22d3ee,60,30);cyan.position.set(-7,6,5);scene.add(cyan);
const warm=new THREE.PointLight(0xf59e0b,45,26);warm.position.set(7,5,4);scene.add(warm);
function M(c,r,m,e,ei){return new THREE.MeshStandardMaterial({color:c,roughness:r===undefined?0.65:r,metalness:m||0.08,emissive:e||0,emissiveIntensity:ei||0});}
const clickables=[],explodables=[],steps=[];
function group(x,y,z,dx,dy,dz){const g=new THREE.Group();g.position.set(x,y,z);g.userData.base=new THREE.Vector3(x,y,z);g.userData.dir=new THREE.Vector3(dx,dy,dz);scene.add(g);explodables.push(g);return g;}
function reg(obj,title,text){obj.traverse(function(o){if(o.isMesh){o.userData.info=[title,text];clickables.push(o);}});}
function box(w,h,d,mat,x,y,z,p){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;(p||scene).add(o);return o;}
function cyl(rt,rb,h,mat,x,y,z,p){const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,26),mat);o.position.set(x,y,z);o.castShadow=true;(p||scene).add(o);return o;}
function sph(r,mat,x,y,z,p){const o=new THREE.Mesh(new THREE.SphereGeometry(r,28,20),mat);o.position.set(x,y,z);o.castShadow=true;(p||scene).add(o);return o;}
function label(text,x,y,z,s,color,p){const c=document.createElement('canvas');c.width=640;c.height=112;const g=c.getContext('2d');g.fillStyle='rgba(3,16,34,0.88)';g.fillRect(6,14,628,84);g.strokeStyle=color||'#67e8f9';g.lineWidth=4;g.strokeRect(6,14,628,84);g.fillStyle='#ffffff';g.font='bold 40px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(text,320,58);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false}));sp.position.set(x,y,z);sp.scale.set(3.1*(s||1),0.54*(s||1),1);sp.renderOrder=20;(p||scene).add(sp);return sp;}
const starGeo=new THREE.BufferGeometry();const starPos=new Float32Array(900*3);
for(let i=0;i<900;i++){starPos[i*3]=(Math.random()-0.5)*90;starPos[i*3+1]=Math.random()*34+3;starPos[i*3+2]=-Math.random()*55-8;}
starGeo.setAttribute('position',new THREE.BufferAttribute(starPos,3));
scene.add(new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xa5f3fc,size:0.09,fog:false})));
sph(1.15,new THREE.MeshBasicMaterial({color:0xfde68a,fog:false}),-17,13,-24);
const terrain=group(0,0,0,0,-1,0);
const ground=new THREE.Mesh(new THREE.CircleGeometry(16,64),M(0x071c33,0.95));ground.rotation.x=-Math.PI/2;ground.position.y=-0.95;ground.receiveShadow=true;terrain.add(ground);
[[-11,-6,4.6,0.9],[-8,-8,3.6,1.25],[10,-7,5,1],[12,4,3.8,0.75],[-12,5,3.4,0.65]].forEach(function(h){const hill=new THREE.Mesh(new THREE.ConeGeometry(h[2],h[3]*2.2,28),M(0x0b3550,0.95));hill.position.set(h[0],h[3]-0.9,h[1]);terrain.add(hill);});
function island(x,z,w,d,color){const g=new THREE.Group();g.position.set(x,-0.45,z);scene.add(g);box(w,0.28,d,M(0x0a2748,0.85),0,0,0,g);const edge=box(w+0.08,0.07,d+0.08,M(color,0.5,0.2,color,0.55),0,0.17,0,g);edge.castShadow=false;const cone=new THREE.Mesh(new THREE.ConeGeometry(Math.min(w,d)*0.42,1.7,6),M(0x123a5c,0.95));cone.rotation.x=Math.PI;cone.position.y=-1;g.add(cone);return g;}
island(-6.2,0,6.2,7,0x22c55e);island(-2.9,-1.9,3.6,4.6,0x38bdf8);island(1.2,0,7,7,0xf59e0b);island(6.3,0,6.4,7.4,0xa78bfa);
label('FIELD SENSING',-6.2,6.2,-3.4,1.1,'#fbbf24');label('SIGNAL ANALYSIS',-2.9,6.2,-4.1,1.05,'#fbbf24');label('GATEWAY CONTROL',1.2,6.2,-3.4,1.1,'#fbbf24');label('CLOUD SERVICES',6.3,6.2,-3.4,1.1,'#fbbf24');
const field=group(-6.2,0,0,-1,0.25,0);
box(5,0.5,5.4,M(0x6b4423,0.98),0,0.05,0,field);box(5,0.34,5.4,M(0x4a2c17,0.98),0,-0.36,0,field);box(5,0.3,5.4,M(0x2f1a0d,1),0,-0.68,0,field);
for(let r=0;r<5;r++){box(4.7,0.16,0.5,M(0x2f1a0d,1),0,0.37,-2+r,field);}
const crops=new THREE.InstancedMesh(new THREE.ConeGeometry(0.17,0.62,8),M(0x22c55e,0.8,0.05,0x14532d,0.35),320);
const dummy=new THREE.Object3D();let ci=0;
for(let r=0;r<8;r++){for(let i=0;i<40;i++){dummy.position.set(-2.25+i*0.115+(Math.random()-0.5)*0.05,0.68,-2.25+r*0.64+(Math.random()-0.5)*0.08);const sc=0.75+Math.random()*0.7;dummy.scale.set(sc,sc,sc);dummy.rotation.y=Math.random()*3;dummy.updateMatrix();crops.setMatrixAt(ci++,dummy.matrix);}}
crops.castShadow=true;field.add(crops);
const sensorMat=M(0x67e8f9,0.32,0.25,0x0891b2,0.9);steps.push(sensorMat);const rings=[];
[[-1.5,1.5],[0.1,-1.3],[1.5,1.4]].forEach(function(p){cyl(0.07,0.1,1.15,M(0xe2e8f0,0.4,0.6),p[0],0.85,p[1],field);sph(0.2,sensorMat,p[0],1.55,p[1],field);const ring=new THREE.Mesh(new THREE.TorusGeometry(0.42,0.03,10,42),new THREE.MeshBasicMaterial({color:0x67e8f9,transparent:true,opacity:0.9}));ring.rotation.x=Math.PI/2;ring.position.set(p[0],1.55,p[1]);field.add(ring);rings.push(ring);});
label('Sensor nodes',0,2.35,1.5,0.9,'#67e8f9',field);reg(field,'FIELD SENSING — Sensor nodes','Sensor nodes send soil moisture readings from the field.');
const infra=group(-6.4,0,3.6,-0.7,-0.2,1);
const tank=cyl(0.85,0.85,1.7,new THREE.MeshStandardMaterial({color:0x38bdf8,transparent:true,opacity:0.55,roughness:0.2}),0,0.85,0,infra);cyl(0.9,0.9,0.12,M(0x94a3b8,0.4,0.7),0,1.76,0,infra);box(0.7,0.55,0.7,M(0xf59e0b,0.5,0.4,0x92400e,0.5),1.25,0.3,0,infra);
label('Reservoir + pump',0.4,2.5,0,0.85,'#38bdf8',infra);reg(infra,'Water reservoir and pump','Stored water is pumped to sprinklers when the threshold decision triggers irrigation.');
const sprayN=520,sPos=new Float32Array(sprayN*3),sSeed=[];for(let i=0;i<sprayN;i++)sSeed.push(Math.random());
const sprayGeo=new THREE.BufferGeometry();sprayGeo.setAttribute('position',new THREE.BufferAttribute(sPos,3));
scene.add(new THREE.Points(sprayGeo,new THREE.PointsMaterial({color:0x7dd3fc,size:0.07,transparent:true,opacity:0.9})));
const solar=group(-9.2,0,-3.4,-1,0.5,-0.6);const spanel=box(2.3,0.09,1.45,M(0x1d4ed8,0.28,0.55,0x1e40af,0.7),0,1.15,0,solar);spanel.rotation.x=-0.5;cyl(0.08,0.1,1.1,M(0x94a3b8,0.4,0.7),0,0.55,0,solar);label('Solar panel',0,2.15,0,0.85,'#93c5fd',solar);reg(solar,'Solar panel','Solar power charges the field system by day.');
const turbine=group(-9.6,0,2.8,-1,0.7,0.5);cyl(0.09,0.14,3.6,M(0xe2e8f0,0.4,0.65),0,1.8,0,turbine);const blades=new THREE.Group();blades.position.set(0,3.65,0.25);turbine.add(blades);
for(let i=0;i<3;i++){const bl=box(0.16,1.35,0.05,M(0xf8fafc,0.5,0.3),0,0.68,0,blades);const holder=new THREE.Group();holder.rotation.z=i*Math.PI*2/3;blades.add(holder);holder.add(bl);bl.position.set(0,0.68,0);}
label('Wind turbine',0,5.15,0,0.85,'#e2e8f0',turbine);reg(turbine,'Wind turbine','Renewable power support for the field station.');
const weather=group(-3.9,0,3.5,-0.4,0.6,1);cyl(0.06,0.08,2.5,M(0xe2e8f0,0.4,0.65),0,1.25,0,weather);box(0.75,0.5,0.18,M(0x0ea5e9,0.4,0.4,0x0369a1,0.7),0,2.35,0,weather);label('Weather station',0,3.25,0,0.85,'#7dd3fc',weather);reg(weather,'Weather station','Rain, temperature and humidity context for irrigation decisions.');
const lora=group(-4.15,0,-2.6,-0.7,1,-0.7);const loraMat=M(0x67e8f9,0.35,0.3,0x0891b2,0.9);steps.push(loraMat);
cyl(0.07,0.11,4,M(0x94a3b8,0.4,0.7),0,2,0,lora);box(0.7,0.95,0.28,M(0x1e293b,0.45,0.5,0x0ea5e9,0.4),0,3.35,0,lora);sph(0.18,loraMat,0,4.15,0,lora);
const waves=[];for(let i=0;i<3;i++){const w=new THREE.Mesh(new THREE.SphereGeometry(1,28,18),new THREE.MeshBasicMaterial({color:0x67e8f9,transparent:true,opacity:0.22,wireframe:true}));w.position.set(0,4.15,0);lora.add(w);waves.push(w);}
label('LoRaWAN link',0,5.05,0,0.95,'#67e8f9',lora);reg(lora,'LoRaWAN link','Long-range low-power radio carries sensor readings to the gateway.');
const rtl=group(-2.75,0,-1.9,-0.35,0.8,-0.8);const rtlMat=M(0x1e293b,0.45,0.45,0x0ea5e9,0.55);steps.push(rtlMat);
box(1.55,0.95,1.05,rtlMat,0,0.85,0,rtl);const bars=[];
for(let i=0;i<9;i++){const b=box(0.11,0.7,0.11,M(0x4ade80,0.4,0.3,0x14532d,0.9),-0.58+i*0.145,1.7,0,rtl);bars.push(b);}
cyl(0.03,0.03,1.7,M(0xe2e8f0,0.4,0.7),0.62,2.1,0,rtl);label('RTL-SDR analysis',0,2.95,0,0.9,'#4ade80',rtl);reg(rtl,'SIGNAL ANALYSIS — RTL-SDR analysis','RTL-SDR spectrum analysis checks the radio signal quality.');
const gw=group(-0.55,0,-2.5,0,1,-0.8);const gwMat=M(0x16a34a,0.45,0.3,0x14532d,0.7);steps.push(gwMat);
cyl(0.09,0.13,3.1,M(0x64748b,0.4,0.7),0,1.55,0,gw);const board=box(1.9,1.25,0.14,gwMat,0,3.45,0,gw);
box(0.55,0.4,0.1,M(0x111827,0.4,0.6),-0.45,3.55,0.13,gw);box(0.4,0.3,0.1,M(0x111827,0.4,0.6),0.42,3.3,0.13,gw);
for(let i=0;i<5;i++){box(1.55,0.045,0.03,M(0xfde68a,0.4,0.6,0x92400e,0.8),0,3.02+i*0.22,0.1,gw);}
const led=sph(0.09,M(0xef4444,0.3,0.2,0x991b1b,2),0.78,3.95,0.15,gw);
const dish=new THREE.Mesh(new THREE.ConeGeometry(0.55,0.35,26,1,true),M(0xe2e8f0,0.4,0.6));dish.position.set(1.15,4.15,0);dish.rotation.z=-0.9;gw.add(dish);
label('Raspberry Pi gateway',0,4.85,0,1,'#4ade80',gw);reg(gw,'GATEWAY CONTROL — Raspberry Pi gateway','Raspberry Pi gateway processes data, uploads data to cloud and triggers notifications.');
const proc=group(0.85,0,-0.7,0.2,0.55,-0.3);const procMat=M(0x2563eb,0.45,0.3,0x1d4ed8,0.7);steps.push(procMat);
box(1.6,1.15,1.1,procMat,0,0.95,0,proc);box(1.25,0.75,0.06,M(0x0ea5e9,0.3,0.4,0x0369a1,1),0,1,0.58,proc);
label('Sensor processing',0,2.15,0,0.9,'#93c5fd',proc);reg(proc,'Sensor processing','Sensor processing checks moisture against the crop needs.');
const dia=group(2.65,0,-0.7,0.55,0.9,-0.3);const diaMat=M(0xf59e0b,0.35,0.4,0x92400e,0.9);steps.push(diaMat);
const diamond=new THREE.Mesh(new THREE.OctahedronGeometry(0.78),diaMat);diamond.position.y=1.85;diamond.castShadow=true;dia.add(diamond);
const holo=[];for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(1.05+i*0.22,0.025,10,64),new THREE.MeshBasicMaterial({color:0xfbbf24,transparent:true,opacity:0.75}));ring.position.y=1.85;ring.rotation.x=Math.PI/2+i*0.35;dia.add(ring);holo.push(ring);}
cyl(0.07,0.1,1.05,M(0x94a3b8,0.4,0.7),0,0.55,0,dia);label('Threshold decision',0,3.25,0,0.95,'#fbbf24',dia);reg(dia,'Threshold decision','Threshold decision triggers irrigation only when soil is too dry.');
const valve=group(3.95,0,1.55,0.8,0.45,0.7);const valveMat=M(0x38bdf8,0.3,0.55,0x0369a1,0.7);steps.push(valveMat);
const pipe=cyl(0.25,0.25,8.8,valveMat,-3.4,0.65,0,valve);pipe.rotation.z=Math.PI/2;
const pipe2=cyl(0.2,0.2,3.4,valveMat,0.7,0.65,0,valve);pipe2.rotation.x=Math.PI/2;
cyl(0.42,0.42,0.85,M(0x64748b,0.35,0.7),0,1.05,0,valve);sph(0.3,valveMat,0,1.62,0,valve);
function gear(x,y,z,r,mat){const g=new THREE.Group();g.position.set(x,y,z);valve.add(g);const disc=cyl(r,r,0.14,mat,0,0,0,g);disc.rotation.x=Math.PI/2;for(let i=0;i<8;i++){const tooth=box(0.13,0.24,0.13,mat,Math.cos(i*Math.PI/4)*(r+0.08),Math.sin(i*Math.PI/4)*(r+0.08),0,g);tooth.rotation.z=i*Math.PI/4;}return g;}
const gear1=gear(0,1.68,0.2,0.5,valveMat);const gear2=gear(0.8,1.3,0.2,0.35,M(0xf59e0b,0.45,0.4,0x92400e,0.7));
label('Solenoid valve',0,2.7,0,0.95,'#38bdf8',valve);reg(valve,'Solenoid valve','Solenoid valve opens and water flows to the field.');
const waterN=620,pPos=new Float32Array(waterN*3),seed=[];for(let i=0;i<waterN;i++)seed.push(Math.random());
const pGeo=new THREE.BufferGeometry();pGeo.setAttribute('position',new THREE.BufferAttribute(pPos,3));
scene.add(new THREE.Points(pGeo,new THREE.PointsMaterial({color:0x38bdf8,size:0.09,transparent:true,opacity:0.95})));
const cloud=group(6.45,3.95,-2.2,1,1,-0.7);const cloudMat=M(0xf8fafc,0.5,0.05,0x6d28d9,0.5);steps.push(cloudMat);
[[0,0,0,1.05],[-0.95,-0.12,0,0.72],[0.95,-0.1,0,0.78],[0.25,0.42,0,0.72]].forEach(function(s){sph(s[3],cloudMat,s[0],s[1],s[2],cloud);});
label('Cloud platform',0,1.65,0,1,'#c4b5fd',cloud);reg(cloud,'CLOUD SERVICES — Cloud platform','Cloud platform stores readings for monitoring, trends and alerts.');
const cubes=[];for(let i=0;i<26;i++){const c=box(0.17,0.17,0.17,M(0xa78bfa,0.35,0.3,0x6d28d9,1),5.5+Math.random()*2,2+Math.random()*1.6,-2.2+(Math.random()-0.5)*1.4);c.userData.y=c.position.y;cubes.push(c);}
function panel(title,x,y,z,color,kind,infoTitle,infoText){const c=document.createElement('canvas');c.width=512;c.height=340;const g=c.getContext('2d');g.fillStyle='rgba(3,16,34,0.94)';g.fillRect(0,0,512,340);g.strokeStyle=color;g.lineWidth=8;g.strokeRect(6,6,500,328);g.fillStyle='#ffffff';g.font='bold 42px Arial';g.textAlign='center';g.fillText(title,256,62);g.strokeStyle=color;g.fillStyle=color;g.lineWidth=9;
if(kind==='bars'){[70,120,90,160,130,190].forEach(function(h,i){g.fillRect(62+i*68,300-h,42,h);});}
else if(kind==='line'){g.beginPath();for(let i=0;i<8;i++){const px=55+i*58,py=250-Math.sin(i*1.1)*65-i*7;if(i===0)g.moveTo(px,py);else g.lineTo(px,py);}g.stroke();}
else if(kind==='alert'){g.beginPath();g.moveTo(256,105);g.lineTo(360,285);g.lineTo(152,285);g.closePath();g.stroke();g.font='bold 90px Arial';g.fillText('!',256,255);}
else{for(let i=0;i<4;i++){g.beginPath();g.ellipse(256,135+i*42,150,26,0,0,Math.PI*2);g.stroke();}}
const grp=group(x,y,z,0.7,0.25,0.3);const mesh=new THREE.Mesh(new THREE.BoxGeometry(1.95,1.3,0.1),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));grp.add(mesh);box(2.05,1.4,0.06,M(0x1e293b,0.5,0.4),0,0,-0.07,grp);cyl(0.06,0.08,0.75,M(0x94a3b8,0.4,0.7),0,-1,0,grp);reg(grp,infoTitle,infoText);return grp;}
panel('Data storage',5.15,1.35,-2.45,'#a78bfa','db','Sensor data storage','Sensor data storage feeds monitoring with every reading.');
const dashG=panel('Dashboard',7.45,1.35,-2.45,'#4ade80','line','Monitoring dashboard','Monitoring dashboard supports trends the farmer can read at a glance.');
for(let i=0;i<6;i++){box(0.18,0.35+i*0.14,0.18,M(0x4ade80,0.4,0.3,0x14532d,0.8),-0.72+i*0.29,-1.05+(0.35+i*0.14)/2,0.35,dashG);}
panel('Trend analytics',5.15,1.35,0.4,'#38bdf8','bars','Trend analytics','Trend analytics shows moisture and watering patterns over time.');
panel('Threshold alerts',7.45,1.35,0.4,'#fbbf24','alert','Threshold alerts','Threshold alerts notify the farmer when action is needed.');
const farmer=group(6.7,0,3.25,1,-0.1,1);
box(1.85,1.35,1.6,M(0xfde68a,0.82),0,0.68,0,farmer);const roof=new THREE.Mesh(new THREE.ConeGeometry(1.55,0.85,4),M(0xb45309,0.8));roof.position.y=1.78;roof.rotation.y=Math.PI/4;farmer.add(roof);
box(0.5,0.85,0.08,M(0x78350f,0.85),0,0.45,0.84,farmer);
[[-2.1,-0.4],[1.65,-0.5],[2.05,0.75]].forEach(function(p){cyl(0.09,0.13,0.85,M(0x78350f,0.9),p[0],0.42,p[1],farmer);sph(0.55,M(0x22c55e,0.85,0.05,0x14532d,0.3),p[0],1.2,p[1],farmer);});
for(let i=0;i<7;i++){box(0.09,0.62,0.09,M(0xd6b25e,0.85),-1.9+i*0.62,0.31,1.25,farmer);}
box(3.9,0.09,0.07,M(0xd6b25e,0.85),0,0.5,1.25,farmer);
sph(0.24,M(0xfbbf24,0.6),-1.35,1.05,0.9,farmer);cyl(0.2,0.26,0.75,M(0x2563eb,0.7),-1.35,0.55,0.9,farmer);box(0.34,0.5,0.06,M(0x111827,0.4,0.5,0x0ea5e9,0.8),-1.02,0.78,1.05,farmer);
label('Farmer remote',0,2.85,0,0.95,'#fde68a',farmer);reg(farmer,'Farmer monitors and controls remotely','Farmer monitors and controls the system remotely from phone or dashboard.');
const drone=new THREE.Group();scene.add(drone);box(0.55,0.16,0.4,M(0x111827,0.4,0.6),0,0,0,drone);const rotors=[];
[[-0.42,-0.32],[0.42,-0.32],[-0.42,0.32],[0.42,0.32]].forEach(function(p){const r=cyl(0.3,0.3,0.03,new THREE.MeshBasicMaterial({color:0x67e8f9,transparent:true,opacity:0.55}),p[0],0.14,p[1],drone);rotors.push(r);});
label('Drone',0,0.75,0,0.7,'#67e8f9',drone);reg(drone,'Drone survey','Drone flies a survey path over the field.');
const sat=new THREE.Group();scene.add(sat);box(0.85,0.5,0.5,M(0xe2e8f0,0.35,0.7),0,0,0,sat);box(1.7,0.06,0.55,M(0x1d4ed8,0.3,0.55,0x1e40af,0.7),-1.25,0,0,sat);box(1.7,0.06,0.55,M(0x1d4ed8,0.3,0.55,0x1e40af,0.7),1.25,0,0,sat);
const beam=new THREE.Mesh(new THREE.ConeGeometry(0.9,5.5,26,1,true),new THREE.MeshBasicMaterial({color:0x67e8f9,transparent:true,opacity:0.1,side:THREE.DoubleSide}));beam.position.y=-2.9;sat.add(beam);
label('Satellite',0,1,0,0.75,'#93c5fd',sat);reg(sat,'Satellite beam','Satellite link supports remote monitoring.');
const links=[];
function link(a,b,color){const curve=new THREE.QuadraticBezierCurve3(new THREE.Vector3(a[0],a[1],a[2]),new THREE.Vector3((a[0]+b[0])/2,Math.max(a[1],b[1])+1.35,(a[2]+b[2])/2),new THREE.Vector3(b[0],b[1],b[2]));const geo=new THREE.BufferGeometry().setFromPoints(curve.getPoints(48));scene.add(new THREE.Line(geo,new THREE.LineBasicMaterial({color:color||0x67e8f9,transparent:true,opacity:0.85})));for(let i=0;i<3;i++){const dot=sph(0.09,new THREE.MeshBasicMaterial({color:color||0xa5f3fc}),a[0],a[1],a[2]);dot.castShadow=false;links.push({curve:curve,dot:dot,off:i/3});}}
link([-6.2,1.6,1.4],[-4.15,4.7,-2.6]);link([-4.15,4.5,-2.6],[-2.75,1.8,-1.9]);link([-2.75,1.5,-1.9],[-0.55,3.6,-2.5]);link([-0.55,3.4,-2.5],[0.85,1.6,-0.7]);link([0.85,1.6,-0.7],[2.65,1.9,-0.7],0xfbbf24);link([2.65,1.9,-0.7],[3.95,1.7,1.55],0xfbbf24);link([-0.55,4.1,-2.5],[6.45,4.4,-2.2],0xa78bfa);link([6.45,3.6,-2.2],[7.45,2.1,-2.45],0x4ade80);link([6.45,3.6,-2.2],[5.35,1.5,3.6],0xfde68a);link([3.95,0.8,1.55],[-4.6,0.8,1.2],0x38bdf8);
let camAnim=null,tour=false;
function flyTo(pos,target,dur){camAnim={t0:performance.now(),dur:dur||1600,fromP:camera.position.clone(),toP:new THREE.Vector3(pos[0],pos[1],pos[2]),fromT:controls.target.clone(),toT:new THREE.Vector3(target[0],target[1],target[2])};}
const views={Front:[0,5.5,19],Top:[0,21,7],Side:[19,6,0],Orbit:[12.5,9,16.5]};
ui.addEventListener('click',function(e){const v=e.target.dataset&&e.target.dataset.view;if(!v)return;controls.autoRotate=false;
if(v==='Tour'){tour=true;flyTo([0,5.5,19],[0,1.2,0],2200);setTimeout(function(){if(tour)flyTo([-15,9,13],[0,1.2,0],2200);},2400);setTimeout(function(){if(tour)flyTo([15,9,-11],[0,1.2,0],2200);},4800);setTimeout(function(){if(tour){tour=false;flyTo([12.5,9,16.5],[0,1.2,0],2200);}},7200);}
else{tour=false;if(v==='Orbit')controls.autoRotate=!RM;flyTo(views[v],[0,1.2,0],1600);}});
ex.querySelector('input').addEventListener('input',function(e){const k=e.target.value/100;explodables.forEach(function(g){g.position.copy(g.userData.base).addScaledVector(g.userData.dir,k*2.4);});});
const ray=new THREE.Raycaster(),ptr=new THREE.Vector2();
function pick(e,focus){const r=renderer.domElement.getBoundingClientRect();ptr.x=((e.clientX-r.left)/r.width)*2-1;ptr.y=-((e.clientY-r.top)/r.height)*2+1;ray.setFromCamera(ptr,camera);const hit=ray.intersectObjects(clickables,false)[0];if(hit&&hit.object.userData.info){info.innerHTML='<b>'+hit.object.userData.info[0]+'</b><br>'+hit.object.userData.info[1];renderer.domElement.style.cursor='pointer';if(focus){const p=new THREE.Vector3();hit.object.getWorldPosition(p);flyTo([p.x+4.5,p.y+3,p.z+6.5],[p.x,p.y,p.z],1300);}}else{renderer.domElement.style.cursor='grab';}}
renderer.domElement.addEventListener('pointermove',function(e){pick(e,false);});
renderer.domElement.addEventListener('click',function(e){pick(e,false);});
renderer.domElement.addEventListener('dblclick',function(e){pick(e,true);});
function resize(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
new ResizeObserver(resize).observe(stage);resize();
if(!RM){flyTo([12.5,9,16.5],[0,1.2,0],2600);}else{camera.position.set(11,8,14);}
let visible=true;new IntersectionObserver(function(es){visible=es[0].isIntersecting;}).observe(stage);
const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);if(!visible)return;const t=clock.getElapsedTime();
if(camAnim){const u=Math.min(1,(performance.now()-camAnim.t0)/camAnim.dur);const e=1-Math.pow(1-u,3);camera.position.lerpVectors(camAnim.fromP,camAnim.toP,e);controls.target.lerpVectors(camAnim.fromT,camAnim.toT,e);if(u>=1)camAnim=null;}
const step=Math.floor(t/1.15)%steps.length;steps.forEach(function(m,i){m.emissiveIntensity=i===step?1.9:0.55;});
rings.forEach(function(r,i){const u=(t*0.65+i*0.33)%1;r.scale.setScalar(1+u*1.9);r.material.opacity=0.92-u*0.7;});
waves.forEach(function(w,i){const u=(t*0.45+i*0.33)%1;w.scale.setScalar(0.6+u*3.2);w.material.opacity=0.26*(1-u);});
bars.forEach(function(b,i){b.scale.y=0.55+Math.abs(Math.sin(t*3+i))*1.25;});
led.material.emissiveIntensity=(Math.sin(t*6)>0?2.2:0.25);
diamond.rotation.y=RM?0.7:t*0.95;holo.forEach(function(r,i){r.rotation.z=RM?0:t*(0.5+i*0.22);});
gear1.rotation.z=RM?0:t*1.1;gear2.rotation.z=RM?0:-t*1.55;blades.rotation.z=RM?0:t*3.2;
cloud.position.y=cloud.userData.base.y+Math.sin(t*1.05)*0.14;
cubes.forEach(function(c,i){c.position.y=c.userData.y-((t*0.55+i*0.13)%1.7);c.rotation.y=t+i;});
drone.position.set(-6.2+Math.cos(t*0.42)*3.4,4.6+Math.sin(t*1.7)*0.25,Math.sin(t*0.42)*3.1);drone.rotation.y=-t*0.42;rotors.forEach(function(r){r.rotation.y=t*28;});
sat.position.set(Math.cos(t*0.16)*10.5,9.2+Math.sin(t*0.5)*0.5,Math.sin(t*0.16)*7-3);sat.rotation.y=-t*0.16;beam.material.opacity=0.09+Math.abs(Math.sin(t*1.4))*0.09;
links.forEach(function(l){const u=(t*0.2+l.off)%1;l.dot.position.copy(l.curve.getPoint(u));});
for(let i=0;i<waterN;i++){const u=(seed[i]+t*0.3)%1;pPos[i*3]=3.9-u*8.5;pPos[i*3+1]=0.7-Math.sin(u*Math.PI)*0.14+(Math.random()-0.5)*0.03;pPos[i*3+2]=1.55-u*0.35+(Math.random()-0.5)*0.18;}
pGeo.attributes.position.needsUpdate=true;
for(let i=0;i<sprayN;i++){const u=(sSeed[i]+t*0.55)%1;const src=i%3;const sx=[-7.6,-6.1,-4.8][src],sz=[1.5,0.2,-1.2][src];sPos[i*3]=sx+Math.cos(i)*u*1.15;sPos[i*3+1]=1.15+Math.sin(u*Math.PI)*0.75-u*0.55;sPos[i*3+2]=sz+Math.sin(i)*u*0.75;}
sprayGeo.attributes.position.needsUpdate=true;
controls.update();renderer.render(scene,camera);}
animate();
const mini=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});mini.setPixelRatio(1);mini.setSize(360,190);
const miniCam=new THREE.PerspectiveCamera(42,360/190,0.1,50);miniCam.position.set(4.2,3,5.5);miniCam.lookAt(0,0,0);
function miniScene(kind){const s=new THREE.Scene();s.fog=new THREE.Fog(0x000415,9,18);s.add(new THREE.AmbientLight(0xbfd9ff,0.95));const d=new THREE.DirectionalLight(0xffffff,2.4);d.position.set(4,6,3);s.add(d);const g=new THREE.Group();s.add(g);
function B(w,h,dep,c,x,y,z){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,dep),M(c,0.55,0.25,c,0.25));o.position.set(x,y,z);g.add(o);return o;}
function S(r,c,x,y,z){const o=new THREE.Mesh(new THREE.SphereGeometry(r,24,18),M(c,0.45,0.25,c,0.55));o.position.set(x,y,z);g.add(o);return o;}
function C(rt,rb,h,c,x,y,z){const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,24),M(c,0.5,0.35,c,0.3));o.position.set(x,y,z);g.add(o);return o;}
if(kind.indexOf('Mini LLM')>=0){for(let l=0;l<3;l++){for(let i=0;i<4;i++){S(0.22,[0x67e8f9,0xa78bfa,0x4ade80][l],-1.2+l*1.2,-0.75+i*0.5,Math.sin(i+l)*0.35);}}}
else if(kind.indexOf('Fridge')>=0){B(1.35,2.35,0.95,0xe2e8f0,-0.7,0.35,0);B(1.1,0.06,0.7,0x94a3b8,-0.7,0.85,0.5);S(0.34,0xef4444,0.85,-0.25,0.25);S(0.3,0xf59e0b,1.35,0.35,-0.2);const cone=new THREE.Mesh(new THREE.ConeGeometry(0.42,1.1,20),M(0x22c55e,0.7,0.1,0x14532d,0.4));cone.position.set(0.95,1.25,-0.2);g.add(cone);}
else if(kind.indexOf('AirAware')>=0){B(2.7,0.12,2.2,0x334155,0,-0.85,0);B(2.7,1.9,0.12,0x1e3a5f,0,0.1,-1.05);B(0.8,1.1,0.08,0x67e8f9,0.65,0.35,-0.95);for(let i=0;i<34;i++){S(0.075,i%3?0x67e8f9:0x4ade80,-1.1+Math.random()*2.2,-0.55+Math.random()*1.5,-0.55+Math.random()*1.1);}}
else if(kind.indexOf('CitePilot')>=0){const doc=B(1.45,2,0.12,0xf8fafc,-0.55,0.35,0);doc.rotation.z=-0.12;for(let i=0;i<5;i++){B(1.07,0.07,0.04,0x334155,-0.55,0.95-i*0.32,0.09);}B(0.34,0.34,0.34,0xfbbf24,1.05,0.75,0.35);B(0.75,0.55,0.12,0x38bdf8,0.75,-0.35,0.45);}
else if(kind.indexOf('Solar')>=0){S(0.62,0xfde68a,-1.35,1.05,-0.4);const p=B(1.9,0.09,1.25,0x1d4ed8,0.25,0.15,0);p.rotation.x=-0.45;C(0.07,0.09,1.5,0x94a3b8,1.35,0,0);S(0.34,0xfde68a,1.35,0.95,0);}
else if(kind.indexOf('AstraDesk')>=0){B(2.5,0.16,1.25,0x78350f,0,-0.25,0);B(1.25,0.82,0.09,0x0ea5e9,-0.35,0.45,-0.35);S(0.34,0xa78bfa,1.05,0.65,0.25);B(0.85,0.12,0.5,0x111827,-0.2,-0.08,0.35);}
else if(kind.indexOf('Daily Apps')>=0){B(0.82,1.75,0.12,0x111827,-1.15,0.3,0);B(0.68,1.45,0.04,0x0ea5e9,-1.15,0.3,0.09);[0.55,0.9,0.7,1.15].forEach(function(h,i){B(0.48,h*1.6,0.48,0x334155,0.15+i*0.62,-0.85+h*0.8,-0.25);});}
else if(kind.indexOf('Skills')>=0){for(let i=0;i<9;i++){const b=B(0.52,0.52,0.52,[0x22d3ee,0xa78bfa,0x4ade80,0xf59e0b][i%4],-1.4+(i%3)*1.4,-0.7+Math.floor(i/3)*0.85,Math.sin(i)*0.4);b.rotation.set(0.4,i*0.4,0.2);}}
else if(kind.indexOf('DSA')>=0){const pts=[];for(let i=0;i<9;i++){const x=-1.5+(i%3)*1.5,y=-0.8+Math.floor(i/3)*0.85,z=Math.sin(i)*0.4;S(0.24,0x67e8f9,x,y,z);pts.push(new THREE.Vector3(x,y,z));}g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x67e8f9})));}
else if(kind.indexOf('NOVA')>=0||kind.indexOf('Brand')>=0){const torus=new THREE.Mesh(new THREE.TorusKnotGeometry(0.72,0.24,110,16),M(0xa78bfa,0.35,0.55,0x6d28d9,0.65));torus.position.y=0.25;g.add(torus);S(0.32,0xfbbf24,1.25,0.95,0.4);}
else{B(3.1,0.18,0.85,0x334155,0,-0.55,0);for(let i=0;i<5;i++){B(0.48,0.48,0.48,[0x22d3ee,0xf59e0b,0x4ade80,0xa78bfa,0xef4444][i],-1.25+i*0.63,-0.2,0);}}
return {s:s,g:g};}
function mountMinis(){document.querySelectorAll('.card').forEach(function(card){if(card.querySelector('.mini3d'))return;const h=card.querySelector('h3');const title=h?h.textContent:'';const cv=document.createElement('canvas');cv.className='mini3d';cv.width=360;cv.height=190;cv.title=title+' real 3D scene';const boxEl=card.querySelector('.scene');if(boxEl){boxEl.replaceWith(cv);}else{card.prepend(cv);}card._mini=miniScene(title);card._cv=cv;});}
mountMinis();
const grid=document.getElementById('grid');if(grid){new MutationObserver(mountMinis).observe(grid,{childList:true});}
let miniVisible=true;if(grid){new IntersectionObserver(function(es){miniVisible=es[0].isIntersecting;}).observe(grid);}
setInterval(function(){if(RM||!miniVisible)return;const t=performance.now()/1000;document.querySelectorAll('.card').forEach(function(card){if(!card._mini||!card._cv)return;const r=card._cv.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;card._mini.g.rotation.y=t*0.75;card._mini.g.position.y=Math.sin(t*1.6)*0.08;mini.render(card._mini.s,miniCam);card._cv.getContext('2d').drawImage(mini.domElement,0,0);});},110);
}catch(err){console.warn('Immersive 3D fallback',err);}
