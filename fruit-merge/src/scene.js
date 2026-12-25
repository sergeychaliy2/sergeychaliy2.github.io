'use strict';

// Дорожки бликов зависят от горизонта фоновой иллюстрации и кадрирования cover.
class Lagoon {
  constructor(canvas, beach) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.beach = beach;
    this.last = -100;
    this.ripples = Array.from({length: 130}, () => ({
      u:Math.random(), v:Math.random(), phase:Math.random() * Math.PI*2,
      speed:1.2 + Math.random()*2, size:0.4 + Math.random()*1.5
    }));
    this.resize = this.resize.bind(this);
    beach.addEventListener('load',this.resize);
    new ResizeObserver(this.resize).observe(beach);
    this.resize();
  }

  resize() {
    const { naturalWidth:w,naturalHeight:h,clientWidth:width,clientHeight:height } = this.beach;
    if (!w || !width) return;
    const scaled = Math.max(width/w, height/h)*h;
    const top = (height-scaled)/2 + scaled * (w < h ? .657 : .641);
    const depth = Math.max(0,Math.min(height-top,scaled * (w < h ? .155 : .207)));
    this.canvas.style.top = top+'px';
    this.canvas.style.height = depth+'px';
    this.canvas.width = Math.min(1792,width);
    this.canvas.height = Math.max(1,Math.round(this.canvas.width * depth / width));
  }

  draw(time, quiet) {
    const {ctx,canvas} = this;
    if (quiet) {
      if (this.last !== 0) ctx.clearRect(0,0,canvas.width,canvas.height);
      this.last = 0;
      return;
    }
    if (time - this.last < 1000/26) return;
    this.last = time;
    const t=time*.001, w=canvas.width, h=canvas.height;
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle='#fff';
    const count=Math.min(this.ripples.length,Math.max(52,w/11));
    for (let i=0;i<count;i++) {
      const p=this.ripples[i];
      const wave=t*p.speed+p.phase;
      const v=p.v*p.v;
      const x=p.u*w + Math.sin(wave*.55)*w*.009;
      const y=v*h + Math.sin(wave)*h*.014;
      const crest=Math.max(0,Math.sin(wave));
      if (crest < .05) continue;
      const len=p.size*(4+v*11)*crest;
      ctx.globalAlpha=.72*crest*crest;
      ctx.beginPath();
      ctx.ellipse(x,y,len,.6+v*1.1,Math.sin(wave*.6)*.08,0,Math.PI*2);
      ctx.fill();
      if (i%6===0 && crest>.78) glint(ctx,x,y,len*.68);
    }
    ctx.globalAlpha=1;
  }
}

function glint(ctx,x,y,r) {
  ctx.fillStyle='#fff';
  ctx.beginPath();
  ctx.moveTo(x,y-r);
  ctx.quadraticCurveTo(x,y,x+r,y);
  ctx.quadraticCurveTo(x,y,x,y+r);
  ctx.quadraticCurveTo(x,y,x-r,y);
  ctx.quadraticCurveTo(x,y,x,y-r);
  ctx.fill();
}

class FruitView {
  constructor(canvas,images) {
    this.canvas=canvas;
    this.ctx=canvas.getContext('2d');
    this.images=images;
    this.sprites=FRUITS.map(f=>images[f.key]);
    this.smiles=FRUITS.map(f=>images['smile-'+f.key]);
    this.fx=[images.juice,images.drop,images.leaf,images.star,images.bubble,images.flower];
    this.pool=Array.from({length:112},()=>({life:0}));
    this.notices=Array.from({length:8},()=>({life:0}));
    this.resize();
  }

  resize() {
    if (!this.canvas.clientWidth) return;
    const factor=Math.min(2.5,devicePixelRatio||1);
    const size=Math.min(1320,Math.round(this.canvas.clientWidth*factor));
    if (this.canvas.width !== size) {
      this.canvas.width=size;
      this.canvas.height=Math.round(size*FIELD.height/FIELD.width);
    }
    const scale=size/FIELD.width;
    this.ctx.setTransform(scale,0,0,scale,0,0);
  }

  clear() {
    for (const p of this.pool) p.life=0;
    for (const n of this.notices) n.life=0;
  }

  burst(x,y,level,score,combo,star,quiet) {
    const big=level>=LAST || star;
    const note=this.notices.find(n=>n.life<=0) || this.notices[0];
    note.x=clamp(x,89,FIELD.width-89);
    note.y=clamp(y-25,100,FIELD.height-46);
    note.life=1;
    note.color=combo>1?'#ffe535':'#fff';
    note.text=(combo>1?'×'+combo+'  ':'')+'+'+score;
    note.big=big;
    if (quiet) return;
    const count=big?52:Math.min(34,12+combo*4);
    let remaining=count;
    for (const p of this.pool) {
      if (p.life>0) continue;
      const angle=Math.PI*2*remaining/count+Math.random()*.15;
      const speed=(big?250:125)*(1+Math.random());
      p.x=x;p.y=y;
      p.vx=Math.cos(angle)*speed;
      p.vy=Math.sin(angle)*speed-162;
      p.angle=angle;
      p.size=8+Math.random()*(big?22:14);
      p.duration=.44+Math.random()*.37+(big?.28:0);
      p.life=p.duration;
      p.image=this.fx[remaining%4===0?3:remaining%3===0?2:remaining%5===0?4:(level+remaining)%2];
      if (level>=LAST && remaining%7===0) p.image=this.fx[5];
      if (--remaining===0) break;
    }
  }

  fruit(type,x,y,r,angle,twinkle,smiling=false) {
    const img=smiling && this.smiles[type].naturalWidth ? this.smiles[type] : this.sprites[type];
    const ctx=this.ctx;
    if (!img.naturalWidth) return;
    const ratio=img.naturalHeight/img.naturalWidth;
    const w=2*r*(type===4?1.06:1.015),h=w*ratio;
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(angle);
    ctx.drawImage(img,-w/2,-h+r,w,h);
    if (twinkle>0) glint(ctx,-r*.48,-r*.61,twinkle*r*.24);
    ctx.restore();
  }

  gesture(elapsed,x) {
    const hand=this.images.hand;
    if (!hand.naturalWidth) return;
    const ctx=this.ctx, y=225;
    ctx.save();
    ctx.globalAlpha=.86*clamp(Math.min((elapsed-.24)*4,(3.32-elapsed)*3.2),0,1);
    ctx.strokeStyle='#fff';
    ctx.lineWidth=4;
    ctx.beginPath();
    ctx.moveTo(112,y);ctx.lineTo(328,y);
    ctx.moveTo(126,y-13);ctx.lineTo(112,y);ctx.lineTo(126,y+13);
    ctx.moveTo(314,y-13);ctx.lineTo(328,y);ctx.lineTo(314,y+13);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x,y,17+5*Math.sin(elapsed*5),0,2*Math.PI);
    ctx.fillStyle='#129ee4';ctx.fill();ctx.stroke();
    ctx.drawImage(hand,x-34,y-12,106,106);
    ctx.restore();
  }

  // Две кромки пены идут с разной скоростью. Плоды всплывают при пересечении с волной.
  wash(world,elapsed) {
    const ctx=this.ctx,{width:w,height:h}=FIELD, wave=this.images.wave;
    const u=clamp(elapsed/1.53,0,1);
    const rise=u<.64 ? (1-Math.cos(u/.64*Math.PI))*.5 : 1-((u-.64)/.36)**2;
    const level=h+127-rise*(h+228);
    ctx.clearRect(0,0,w,h);
    const foam=(y,x)=>{
      const width=w*1.52, height=width/2;
      if (wave.naturalWidth) ctx.drawImage(wave,x,y-height*.5,width,height);
      const end=y+height*.5;
      if (end>h+110) return;
      const deep=ctx.createLinearGradient(0,end-110,0,end+305);
      deep.addColorStop(0,'rgba(0,200,209,0)');
      deep.addColorStop(.26,'#00c7d2');
      deep.addColorStop(1,'#078ed9');
      ctx.fillStyle=deep;
      ctx.fillRect(0,end-110,w,h-end+110);
      ctx.save();
      for (let i=0;i<32;i++) {
        const d=end-24+(i*157)%340;
        const pos=(i*89)%w+Math.cos(u*6+i)*16;
        ctx.globalAlpha=.05+.13*Math.sin(u*6+i)**2;
        ctx.fillStyle='#c2fbff';
        ctx.beginPath();
        ctx.ellipse(pos,d,8+(i%6)*3,1,Math.sin(i)*.1,0,Math.PI*2);
        ctx.fill();
      }
      ctx.restore();
    };
    foam(level-7,-180+u*100);
    for(const b of world.balls) {
      const lifted=clamp((elapsed-.1-(h-b.y)/925)/.59,0,1);
      const x=b.x+Math.sin(b.x*.05+elapsed*5)*lifted*48;
      const y=b.y-(b.y+b.r+65)*lifted*lifted;
      this.fruit(b.type,x,y,b.r,b.angle+lifted*(b.x/w-.5)*8,0,lifted>.3);
    }
    foam(level+69, -25-u*156);
    if(this.images.bubble.naturalWidth) {
      for(let i=0;i<36;i++) {
        const y=h+50-(u*(h+260)*(1.12+(i%6)*.09))+(i%9)*29;
        const x=i*157%w+Math.cos(u*10+i)*24;
        const size=12+i%5*6;
        ctx.drawImage(this.images.bubble,x-size*.5,y,size,size);
      }
    }
  }

  draw(world,t,dt,quiet,guide,tutorial=0) {
    const ctx=this.ctx, {width:w,height:h,line,launchY} = FIELD;
    ctx.clearRect(0,0,w,h);
    const blink=world.danger?Math.min(1,world.danger/FIELD.grace):0;
    ctx.fillStyle=blink?'rgba(255,58,87,'+(.09+.33*blink)+')':'rgba(115,222,255,.16)';
    ctx.fillRect(0,0,w,line);
    ctx.beginPath();
    ctx.setLineDash([8,9]);
    ctx.lineCap='round';
    ctx.strokeStyle=blink?'#bd0841':'#ef367e';
    ctx.lineWidth=blink?4:3;
    ctx.moveTo(6,line);ctx.lineTo(w-6,line);ctx.stroke();
    ctx.setLineDash([]);
    if (blink) {
      ctx.fillStyle='#ffdc23';
      ctx.fillRect(0,line-2,w*blink,4);
    }
    const showing=!quiet && tutorial>.24 && tutorial<3.32;
    const swiping=clamp((tutorial-.35)/2.55,0,1);
    const x=showing?world.aim-96*Math.sin(swiping*2*Math.PI):world.aim;
    const r=FRUITS[world.current].radius;
    const ready=world.ready;
    if (ready && guide) {
      let to=h-r;
      for (const b of world.balls) {
        const d=(b.r+r)**2 - (x-b.x)**2;
        if (d>=0) to=Math.min(to,b.y-Math.sqrt(d));
      }
      ctx.fillStyle='#fff';
      ctx.strokeStyle='#1173a5ab';ctx.lineWidth=1.2;
      for (let y=launchY+r+9+(quiet?0:t*26%14);y<to-r*.9;y+=14) {
        ctx.beginPath();ctx.arc(x,y,3,0,Math.PI*2);ctx.stroke();ctx.fill();
      }
      if (to>line+r) {
        ctx.strokeStyle='#f8ffffdb';ctx.lineWidth=2;
        ctx.beginPath();ctx.arc(x,to,r-2,0,Math.PI*2);ctx.stroke();
      }
    }
    let index=0;
    for (const b of world.balls) {
      const pulse=quiet?1:1+.105*Math.sin(b.pop/.27*Math.PI);
      const flash=quiet?0:Math.max(0,Math.sin(t*1.8+index++*4.12)*14-13);
      this.fruit(b.type,b.x,b.y,b.r*pulse,b.angle,flash,!quiet && b.pop>.13);
    }
    if (world.cooldown<.18) {
      ctx.globalAlpha=ready?1:.4;
      const grow=quiet?1:1-world.cooldown/.18;
      const faceTime=t%4.2;
      const smile=!quiet && (faceTime<.42 || (faceTime>.62 && faceTime<.88));
      this.fruit(world.current,x,launchY+(quiet?0:Math.sin(t*3)*1.6),r*grow,quiet?0:.044*Math.sin(t*3),quiet?0:Math.max(0,Math.sin(t*2.7)*5-4),smile);
      ctx.globalAlpha=1;
    }
    this.drawEffects(dt,quiet);
    if (showing) this.gesture(tutorial,x);
  }

  drawEffects(dt,quiet) {
    const ctx=this.ctx;
    for (const p of this.pool) {
      if (p.life<=0) continue;
      p.life-=dt;
      if (quiet || p.life<=0 || !p.image.naturalWidth) continue;
      p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=780*dt;
      const size=p.size*Math.min(1,p.life*6);
      const width=size*p.image.naturalWidth/p.image.naturalHeight;
      ctx.save();
      ctx.translate(p.x,p.y);
      ctx.rotate(p.angle+p.life*6);
      ctx.globalAlpha=Math.min(1,p.life*4);
      ctx.drawImage(p.image,-width/2,-size/2,width,size);
      ctx.restore();
    }
    for (const n of this.notices) {
      if (n.life<=0) continue;
      n.life=Math.max(0,n.life-dt*1.1);
      const pos=n.y-(quiet?0:60*(1-n.life));
      ctx.globalAlpha=Math.min(1,n.life*4);
      ctx.font=n.big?'1000 36px Nunito, sans-serif':'1000 30px Nunito, sans-serif';
      ctx.textAlign='center';ctx.lineJoin='round';
      ctx.strokeStyle='#692787';ctx.lineWidth=7;
      ctx.strokeText(n.text,n.x,pos,172);
      ctx.fillStyle=n.color;
      ctx.fillText(n.text,n.x,pos,172);
      ctx.globalAlpha=1;
    }
  }
}
