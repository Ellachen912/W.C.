export function createAirportSound(){
  let context, output, muted=false;
  return {
    setMuted(value){
      muted=value;
      if(context&&output) output.gain.setTargetAtTime(value?0:.75,context.currentTime,.035);
    },
    start(){
      if(!window.AudioContext&&!window.webkitAudioContext) return;
      const Audio=window.AudioContext||window.webkitAudioContext;
      context??=new Audio();
      if(!output){
        output=context.createGain();
        output.gain.value=muted?0:.75;
        output.connect(context.destination);
      }
      context.resume().catch(()=>{});
      const length=context.sampleRate*2, buffer=context.createBuffer(1,length,context.sampleRate);
      const noise=buffer.getChannelData(0);
      let previous=0;
      for(let i=0;i<length;i++){
        previous=.82*previous+.18*(Math.random()*2-1);
        noise[i]=previous;
      }
      const start=context.currentTime;
      function jet(at,duration,from,to,loudness){
        const source=context.createBufferSource(), filter=context.createBiquadFilter();
        const engine=context.createOscillator(), fan=context.createGain(), level=context.createGain();
        source.buffer=buffer;
        source.loop=true;
        filter.type='lowpass';
        filter.frequency.setValueAtTime(from*7,at);
        filter.frequency.exponentialRampToValueAtTime(to*7,at+duration*.8);
        engine.type='triangle';
        engine.frequency.setValueAtTime(from,at);
        engine.frequency.exponentialRampToValueAtTime(to,at+duration*.8);
        fan.gain.value=.18;
        level.gain.setValueAtTime(0,at);
        level.gain.linearRampToValueAtTime(loudness,at+duration*.36);
        level.gain.exponentialRampToValueAtTime(.001,at+duration);
        source.connect(filter).connect(level);
        engine.connect(fan).connect(level);
        level.connect(output);
        source.start(at);
        engine.start(at);
        source.stop(at+duration);
        engine.stop(at+duration);
        source.onended=()=>{source.disconnect();filter.disconnect();engine.disconnect();fan.disconnect();level.disconnect();};
      }
      jet(start,7.8,42,109,.55);
      jet(start+25.1,7.5,92,41,.45);
    },
  };
}
