export function createAudio(opts:{bgmVolume?:number;sfxVolume?:number;muted?:boolean;muteStorageKey?:string}={}){
  let ctx:AudioContext|null=null;let bgmGain:GainNode|null=null;let sfxGain:GainNode|null=null;
  return {
    get context(){return ctx;}, get bgmGain(){return bgmGain;}, get sfxGain(){return sfxGain;},
    unlock(){ if(ctx){void ctx.resume().catch(()=>{});return;}
      try{ const AC=window.AudioContext||(window as any).webkitAudioContext; if(!AC)return;
        ctx=new AC(); bgmGain=ctx.createGain(); bgmGain.gain.value=opts.bgmVolume??0.26; bgmGain.connect(ctx.destination);
        sfxGain=ctx.createGain(); sfxGain.gain.value=opts.sfxVolume??0.5; sfxGain.connect(ctx.destination);
      }catch{ ctx=null; } }
  };
}
