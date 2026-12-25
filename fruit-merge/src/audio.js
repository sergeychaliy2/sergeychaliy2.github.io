'use strict';

// Короткие звуки синтезируются после первого действия игрока.
class IslandSound {
  constructor(prefs) {
    this.prefs=prefs;
    this.context=null;
    this.beat=0;
    this.nextBeat=0;
    this.lastHit=-1;
    this.melody=[523,659,784,0,880,784,659,0,587,698,880,0,784,698,587,0,
      494,587,784,988,880,0,784,659,523,659,784,0,659,587,523,0];
  }

  unlock() {
    if (!this.prefs.sound || this.unavailable || !window.AudioContext) return;
    if (!this.context) {
      try {
        this.context=new AudioContext();
        this.master=this.context.createGain();
        this.master.connect(this.context.destination);
        this.master.gain.value=.5;
      } catch(error) {
        this.unavailable=true;
        console.warn('Звук недоступен',error);
        return;
      }
    }
    if (this.context.state==='suspended') this.context.resume().catch(e=>console.warn('Звук приостановлен',e));
  }

  update() {
    if (this.master) this.master.gain.setTargetAtTime(this.prefs.sound && !document.hidden?.5:0,this.context.currentTime,.018);
  }

  tone(freq,length,gain=.14,delay=0,end=freq) {
    const ctx=this.context;
    if (!ctx || !this.prefs.sound || document.hidden) return;
    const time=ctx.currentTime+delay;
    const osc=ctx.createOscillator(), envelope=ctx.createGain();
    osc.type='sine';
    osc.frequency.setValueAtTime(freq,time);
    osc.frequency.exponentialRampToValueAtTime(end,time+length*.72);
    envelope.gain.setValueAtTime(.0001,time);
    envelope.gain.exponentialRampToValueAtTime(gain,time+.009);
    envelope.gain.exponentialRampToValueAtTime(.0001,time+length);
    osc.connect(envelope).connect(this.master);
    osc.start(time);osc.stop(time+length+.01);
  }

  tickMusic() {
    if (!this.context || !this.prefs.sound || !this.prefs.music) return;
    const t=this.context.currentTime;
    if (t<this.nextBeat-.06) return;
    const delay=Math.max(0,this.nextBeat-t);
    const i=this.beat%this.melody.length;
    const freq=this.melody[i];
    if (freq) {
      this.tone(freq,.47,.088,delay);
      this.tone(freq*2,.15,.025,delay);
    }
    if (i%4===0) this.tone([131,165,147,175,123,147,131,165][i/4],.82,.095,delay);
    this.nextBeat=t+delay+.247;
    this.beat++;
  }

  tap() { this.tone(470,.11,.14,0,730); }
  drop() { this.tone(420,.18,.15,0,180); }
  hit(v) {
    if (!this.context || this.context.currentTime-this.lastHit<.1) return;
    this.lastHit=this.context.currentTime;
    this.tone(172,.105,Math.min(.16,v/3400),0,99);
  }
  merge(level,combo,bonus) {
    const root=320+level*38+combo*22;
    this.tone(root*.64,.21,.23,0,root);
    this.tone(root*1.25,.25,.16,.065);
    this.tone(root*1.5,.31,.14,.12);
    if (bonus) {
      this.tone(988,.38,.17,.22);this.tone(1175,.42,.14,.33);this.tone(1568,.56,.11,.46);
    }
  }
  surf() {
    const ctx=this.context;
    if (!ctx || !this.prefs.sound) return;
    const buffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*1.48),ctx.sampleRate);
    const data=buffer.getChannelData(0);
    for(let i=0;i<data.length;i++) data[i]=Math.random()*2-1;
    const noise=ctx.createBufferSource(), low=ctx.createBiquadFilter(), env=ctx.createGain();
    noise.buffer=buffer;
    const t=ctx.currentTime;
    low.type='lowpass';
    low.frequency.setValueAtTime(370,t);
    low.frequency.linearRampToValueAtTime(2150,t+.65);
    low.frequency.linearRampToValueAtTime(310,t+1.4);
    env.gain.setValueAtTime(0,t);
    env.gain.linearRampToValueAtTime(.26,t+.62);
    env.gain.linearRampToValueAtTime(0,t+1.45);
    noise.connect(low).connect(env).connect(this.master);
    noise.start(t);
    for(let i=0;i<7;i++) this.tone(350+i*83,.12,.08,.28+i*.115,560+i*96);
  }

  finish() {
    this.tone(784,.42,.2);this.tone(659,.38,.15,.17);this.tone(523,.87,.19,.33);
  }
}
