// ---------------------------------------------
// Web Audio Procedural Sound Synthesizer
// ---------------------------------------------

let audioCtx = null;
let noiseBuffer = null;

function getAudioContext() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

function createNoiseBuffer(ctx) {
    if (noiseBuffer) return noiseBuffer;
    const len = ctx.sampleRate * 2.0;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
    }
    noiseBuffer = buf;
    return buf;
}

export function playExplosionSound(stateParam, estimatedRecovery) {
    const ctx = getAudioContext();
    if (!ctx) return;

    const s = (typeof stateParam === 'object' && stateParam !== null)
        ? stateParam
        : { soundDuration: stateParam || estimatedRecovery };

    const motionStyle = (s.motionStyle != null)
        ? s.motionStyle
        : (typeof state !== 'undefined' && state && state.motionStyle != null ? state.motionStyle : 0);

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.60, now + 0.02);
    master.connect(ctx.destination);

    const dur = s.soundDuration || estimatedRecovery || 1.5;
    const pitch = s.soundPitch || 140;
    const type = s.soundType || 'sine';

    if (motionStyle === 1) {
        // 4-Phase 15s atmospheric cyclone vortex audio howl (sweeping dual bandpass noise filters)
        const totalTornadoDur = 15.0;
        const wind = ctx.createBufferSource();
        wind.buffer = createNoiseBuffer(ctx);
        wind.loop = true;
        const windFilt = ctx.createBiquadFilter();
        windFilt.type = 'bandpass';
        windFilt.frequency.setValueAtTime(60, now);
        windFilt.frequency.linearRampToValueAtTime(180, now + 3.5);  // Phase 1 Ground rumble
        windFilt.frequency.exponentialRampToValueAtTime(580, now + 6.0); // Phase 2 Mid-ascent scream
        windFilt.frequency.linearRampToValueAtTime(320, now + 8.0);  // Phase 2 Funnel crest
        windFilt.frequency.linearRampToValueAtTime(220, now + 11.5); // Phase 3 Canopy roar
        windFilt.frequency.exponentialRampToValueAtTime(45, now + totalTornadoDur); // Phase 4 Dissipation
        windFilt.Q.value = 2.8;

        const windGain = ctx.createGain();
        windGain.gain.setValueAtTime(0.0001, now);
        windGain.gain.exponentialRampToValueAtTime(0.18, now + 3.0);
        windGain.gain.linearRampToValueAtTime(0.38, now + 6.0);
        windGain.gain.linearRampToValueAtTime(0.24, now + 11.5);
        windGain.gain.exponentialRampToValueAtTime(0.0001, now + totalTornadoDur);

        wind.connect(windFilt);
        windFilt.connect(windGain);
        windGain.connect(master);
        wind.start(now);
        wind.stop(now + totalTornadoDur + 0.1);
        setTimeout(() => {
            try {
                wind.disconnect();
                windFilt.disconnect();
                windGain.disconnect();
                master.disconnect();
            } catch (_) {}
        }, (totalTornadoDur + 0.2) * 1000);
        return;
    }

    if (motionStyle === 2) {
        // -- 4-Phase Aero-Elastic Foliage & Wind Storm Synthesizer (~12.0s) --
        // Phase 1: Whispering Foliage Sway (0-2.5s) -> Phase 2: Wind Surge Rush (2.5-7.0s) -> Phase 3: Calming Tailwind (7.0-9.8s) -> Phase 4: Crystal Landing (9.8-12.0s)
        const totalBreezeDur = 12.0;
        const pat = (s && s.pattern) || {};
        const blowDir = (pat.blowDir != null) ? pat.blowDir : 1.0;

        // Stereo Panner (tracking the gust's cross-stage travel)
        const panner = (typeof ctx.createStereoPanner === 'function') ? ctx.createStereoPanner() : null;
        if (panner) {
            const pSign = (blowDir > 0) ? 1.0 : -1.0;
            panner.pan.setValueAtTime(-0.40 * pSign, now);
            panner.pan.linearRampToValueAtTime(0.65 * pSign, now + 6.0);
            panner.pan.linearRampToValueAtTime(0.0, now + 10.5);
            panner.connect(master);
        }
        const audioOut = panner || master;

        // 1. Aerodynamic Wind Noise Body
        const wind = ctx.createBufferSource();
        wind.buffer = createNoiseBuffer(ctx);
        wind.loop = true;

        const windFilt = ctx.createBiquadFilter();
        windFilt.type = 'bandpass';
        windFilt.frequency.setValueAtTime(160, now);
        windFilt.frequency.linearRampToValueAtTime(260, now + 2.5);       // Phase 1: Subtle leafy draft
        windFilt.frequency.exponentialRampToValueAtTime(740, now + 5.5); // Phase 2: Peak wind surge roar
        windFilt.frequency.linearRampToValueAtTime(320, now + 9.8);       // Phase 3: Calming tailwind
        windFilt.frequency.exponentialRampToValueAtTime(60, now + totalBreezeDur);
        windFilt.Q.value = 1.3;

        const windGain = ctx.createGain();
        windGain.gain.setValueAtTime(0.0001, now);
        windGain.gain.exponentialRampToValueAtTime(0.12, now + 1.2);      // Soft entrance
        windGain.gain.linearRampToValueAtTime(0.15, now + 2.5);           // Sway buildup
        windGain.gain.linearRampToValueAtTime(0.38, now + 5.5);           // Surge peak
        windGain.gain.linearRampToValueAtTime(0.10, now + 9.8);           // Tailwind calm
        windGain.gain.exponentialRampToValueAtTime(0.0001, now + totalBreezeDur);

        // 2. Leaf Flutter Amplitude Modulation LFO (Phase 1 & 2)
        const lfo = ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(8.5, now);
        lfo.frequency.linearRampToValueAtTime(14.0, now + 5.5);
        lfo.frequency.linearRampToValueAtTime(4.0, now + totalBreezeDur);

        const lfoDepth = ctx.createGain();
        lfoDepth.gain.setValueAtTime(0.04, now);
        lfoDepth.gain.linearRampToValueAtTime(0.10, now + 5.5);
        lfoDepth.gain.linearRampToValueAtTime(0.0, now + 9.8);

        lfo.connect(lfoDepth);
        lfoDepth.connect(windGain.gain);

        wind.connect(windFilt);
        windFilt.connect(windGain);
        windGain.connect(audioOut);
        wind.start(now);
        wind.stop(now + totalBreezeDur + 0.1);
        lfo.start(now);
        lfo.stop(now + totalBreezeDur + 0.1);

        // 3. Resting Crystal Chime (Phase 4: 9.8s -> 12.0s)
        const chime = ctx.createOscillator();
        chime.type = 'sine';
        chime.frequency.setValueAtTime(587.33, now + 9.8); // D5
        chime.frequency.exponentialRampToValueAtTime(440.0, now + totalBreezeDur); // A4

        const chimeGain = ctx.createGain();
        chimeGain.gain.setValueAtTime(0.0001, now + 9.8);
        chimeGain.gain.exponentialRampToValueAtTime(0.06, now + 10.3);
        chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + totalBreezeDur);

        chime.connect(chimeGain);
        chimeGain.connect(audioOut);
        chime.start(now + 9.8);
        chime.stop(now + totalBreezeDur + 0.1);

        setTimeout(() => {
            try {
                wind.disconnect();
                windFilt.disconnect();
                windGain.disconnect();
                lfo.disconnect();
                lfoDepth.disconnect();
                chime.disconnect();
                chimeGain.disconnect();
                if (panner) panner.disconnect();
                master.disconnect();
            } catch (_) {}
        }, (totalBreezeDur + 0.2) * 1000);
        return;
    }

    if (motionStyle === 3) {
        // -- 4-Layer Ocean Beach Wave Synthesizer (~7.5s) --
        // Simulates: Deep Ocean Swell -> Cresting Wave Crash -> Shoreline Foam Fizz on Sand -> Receding Backwash
        const totalKineticDur = 7.5;

        // Stereo Panner (Left -> Center -> Right across the shoreline)
        const panner = (typeof ctx.createStereoPanner === 'function') ? ctx.createStereoPanner() : null;
        if (panner) {
            panner.pan.setValueAtTime(-0.75, now);
            panner.pan.linearRampToValueAtTime(0.75, now + totalKineticDur);
            panner.connect(master);
        }
        const targetOutput = panner || master;

        // -- 1. Deep Ocean Mass & Gathering Swell (Sub-bass + Low-frequency Water Body) --
        const subSwell = ctx.createOscillator();
        subSwell.type = 'sine';
        subSwell.frequency.setValueAtTime(32, now);
        subSwell.frequency.linearRampToValueAtTime(48, now + 2.5);          // Swell lifting
        subSwell.frequency.linearRampToValueAtTime(58, now + 4.2);          // Wave crest mass
        subSwell.frequency.linearRampToValueAtTime(36, now + 5.8);          // Spreading onto shore
        subSwell.frequency.exponentialRampToValueAtTime(20, now + totalKineticDur);

        const subGain = ctx.createGain();
        subGain.gain.setValueAtTime(0.0001, now);
        subGain.gain.exponentialRampToValueAtTime(0.24, now + 2.0);
        subGain.gain.linearRampToValueAtTime(0.48, now + 4.2);              // Peak wave power
        subGain.gain.linearRampToValueAtTime(0.18, now + 5.8);
        subGain.gain.exponentialRampToValueAtTime(0.0001, now + totalKineticDur);

        subSwell.connect(subGain);
        subGain.connect(targetOutput);
        subSwell.start(now);
        subSwell.stop(now + totalKineticDur + 0.1);

        // -- 2. Breaking Surf & Rolling Whitewater (Dynamic Sweeping Low-pass Noise) --
        const surfNoise = ctx.createBufferSource();
        surfNoise.buffer = createNoiseBuffer(ctx);
        surfNoise.loop = true;

        const surfFilter = ctx.createBiquadFilter();
        surfFilter.type = 'lowpass';
        surfFilter.frequency.setValueAtTime(140, now);
        surfFilter.frequency.exponentialRampToValueAtTime(420, now + 2.2);   // Rising swell rush
        surfFilter.frequency.exponentialRampToValueAtTime(1250, now + 4.2);  // Breaking surf roar
        surfFilter.frequency.linearRampToValueAtTime(550, now + 5.6);        // Spreading wash
        surfFilter.frequency.exponentialRampToValueAtTime(75, now + totalKineticDur); // Backwash hum
        surfFilter.Q.value = 1.1;

        const surfGain = ctx.createGain();
        surfGain.gain.setValueAtTime(0.0001, now);
        surfGain.gain.exponentialRampToValueAtTime(0.18, now + 1.8);
        surfGain.gain.linearRampToValueAtTime(0.52, now + 4.2);              // Peak crest break
        surfGain.gain.linearRampToValueAtTime(0.22, now + 5.6);
        surfGain.gain.exponentialRampToValueAtTime(0.0001, now + totalKineticDur);

        surfNoise.connect(surfFilter);
        surfFilter.connect(surfGain);
        surfGain.connect(targetOutput);
        surfNoise.start(now);
        surfNoise.stop(now + totalKineticDur + 0.1);

        // -- 3. Shoreline Foam Fizz & Sea Spray on Sand (Crisp High-pass/Bandpass Shimmer) --
        const foamNoise = ctx.createBufferSource();
        foamNoise.buffer = createNoiseBuffer(ctx);
        foamNoise.loop = true;

        const foamFilter = ctx.createBiquadFilter();
        foamFilter.type = 'bandpass';
        foamFilter.frequency.setValueAtTime(1400, now);
        foamFilter.frequency.exponentialRampToValueAtTime(2400, now + 3.8);  // Whitecap foam forming
        foamFilter.frequency.exponentialRampToValueAtTime(3200, now + 4.6);  // Sizzling sea foam on sand
        foamFilter.frequency.linearRampToValueAtTime(1800, now + 6.0);       // Bubbles popping
        foamFilter.frequency.exponentialRampToValueAtTime(600, now + totalKineticDur);
        foamFilter.Q.value = 1.4;

        const foamGain = ctx.createGain();
        foamGain.gain.setValueAtTime(0.0001, now);
        foamGain.gain.exponentialRampToValueAtTime(0.04, now + 2.5);
        foamGain.gain.linearRampToValueAtTime(0.38, now + 4.4);              // Crisp foam crash & sizzle
        foamGain.gain.linearRampToValueAtTime(0.26, now + 5.4);              // Sizzling wash
        foamGain.gain.exponentialRampToValueAtTime(0.0001, now + totalKineticDur);

        foamNoise.connect(foamFilter);
        foamFilter.connect(foamGain);
        foamGain.connect(targetOutput);
        foamNoise.start(now);
        foamNoise.stop(now + totalKineticDur + 0.1);

        // -- 4. Receding Undertow Backwash (Gentle Filtering Water Drain) --
        const backwashNoise = ctx.createBufferSource();
        backwashNoise.buffer = createNoiseBuffer(ctx);
        backwashNoise.loop = true;

        const backwashFilter = ctx.createBiquadFilter();
        backwashFilter.type = 'bandpass';
        backwashFilter.frequency.setValueAtTime(700, now + 4.5);
        backwashFilter.frequency.exponentialRampToValueAtTime(280, now + 6.2);
        backwashFilter.frequency.exponentialRampToValueAtTime(90, now + totalKineticDur);
        backwashFilter.Q.value = 1.8;

        const backwashGain = ctx.createGain();
        backwashGain.gain.setValueAtTime(0.0001, now);
        backwashGain.gain.setValueAtTime(0.0001, now + 4.5);
        backwashGain.gain.linearRampToValueAtTime(0.18, now + 5.5);          // Undertow rush
        backwashGain.gain.exponentialRampToValueAtTime(0.0001, now + totalKineticDur);

        backwashNoise.connect(backwashFilter);
        backwashFilter.connect(backwashGain);
        backwashGain.connect(targetOutput);
        backwashNoise.start(now + 4.5);
        backwashNoise.stop(now + totalKineticDur + 0.1);

        setTimeout(() => {
            try {
                subSwell.disconnect();
                subGain.disconnect();
                surfNoise.disconnect();
                surfFilter.disconnect();
                surfGain.disconnect();
                foamNoise.disconnect();
                foamFilter.disconnect();
                foamGain.disconnect();
                backwashNoise.disconnect();
                backwashFilter.disconnect();
                backwashGain.disconnect();
                if (panner) panner.disconnect();
                master.disconnect();
            } catch (_) {}
        }, (totalKineticDur + 0.2) * 1000);
        return;
    }

    if (motionStyle === 4) {
        // -- Poloidal Vortex Ring Synthesizer (~14.0s) --
        // Iris Fold (0-2.6s) -> Poloidal Vortex Roll & Breathing Kelvin Waves (2.6-9.2s) ->
        // Unfurl (9.2-11.8s) -> Crystalline Resolve Home (11.8-14.0s)
        const totalVortexDur = 14.0;

        // 1. Deep Fluid Vortex Hum + Poloidal Breathing AM LFO (1.05Hz)
        const subHum = ctx.createOscillator();
        subHum.type = 'sine';
        subHum.frequency.setValueAtTime(42, now);
        subHum.frequency.exponentialRampToValueAtTime(64, now + 2.6);   // Iris fold into vortex
        subHum.frequency.linearRampToValueAtTime(54, now + 9.2);        // Steady poloidal roll
        subHum.frequency.exponentialRampToValueAtTime(44, now + 11.8);  // Unfurl relaxation
        subHum.frequency.exponentialRampToValueAtTime(30, now + totalVortexDur);

        const subGain = ctx.createGain();
        subGain.gain.setValueAtTime(0.0001, now);
        subGain.gain.exponentialRampToValueAtTime(0.28, now + 2.6);
        subGain.gain.linearRampToValueAtTime(0.24, now + 9.2);
        subGain.gain.linearRampToValueAtTime(0.12, now + 11.8);
        subGain.gain.exponentialRampToValueAtTime(0.0001, now + totalVortexDur);

        const breathLfo = ctx.createOscillator();
        breathLfo.type = 'sine';
        breathLfo.frequency.value = 1.05;
        const breathDepth = ctx.createGain();
        breathDepth.gain.setValueAtTime(0.0001, now);
        breathDepth.gain.linearRampToValueAtTime(0.06, now + 2.6);
        breathDepth.gain.linearRampToValueAtTime(0.05, now + 9.2);
        breathDepth.gain.linearRampToValueAtTime(0.0, now + 11.8);
        breathLfo.connect(breathDepth);
        breathDepth.connect(subGain.gain);

        subHum.connect(subGain);
        subGain.connect(master);
        subHum.start(now);
        subHum.stop(now + totalVortexDur + 0.1);
        breathLfo.start(now);
        breathLfo.stop(now + totalVortexDur + 0.1);

        // 2. Low Resonant Vortex Body Airflow (Sweeping Bandpass Noise)
        const bodyNoise = ctx.createBufferSource();
        bodyNoise.buffer = createNoiseBuffer(ctx);
        bodyNoise.loop = true;

        const bodyFilter = ctx.createBiquadFilter();
        bodyFilter.type = 'bandpass';
        bodyFilter.frequency.setValueAtTime(110, now);
        bodyFilter.frequency.exponentialRampToValueAtTime(340, now + 2.6);
        bodyFilter.frequency.linearRampToValueAtTime(420, now + 6.0);
        bodyFilter.frequency.linearRampToValueAtTime(280, now + 9.2);
        bodyFilter.frequency.exponentialRampToValueAtTime(95, now + totalVortexDur);
        bodyFilter.Q.value = 1.8;

        const bodyGain = ctx.createGain();
        bodyGain.gain.setValueAtTime(0.0001, now);
        bodyGain.gain.exponentialRampToValueAtTime(0.24, now + 2.6);
        bodyGain.gain.linearRampToValueAtTime(0.26, now + 6.2);
        bodyGain.gain.linearRampToValueAtTime(0.16, now + 9.2);
        bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + totalVortexDur);

        bodyNoise.connect(bodyFilter);
        bodyFilter.connect(bodyGain);
        bodyGain.connect(master);
        bodyNoise.start(now);
        bodyNoise.stop(now + totalVortexDur + 0.1);

        // 3. Airy Rim & Throat Whisper (High Bandpass Shimmer)
        const rimNoise = ctx.createBufferSource();
        rimNoise.buffer = createNoiseBuffer(ctx);
        rimNoise.loop = true;

        const rimFilter = ctx.createBiquadFilter();
        rimFilter.type = 'bandpass';
        rimFilter.frequency.setValueAtTime(750, now);
        rimFilter.frequency.exponentialRampToValueAtTime(1350, now + 5.8);
        rimFilter.frequency.linearRampToValueAtTime(980, now + 9.2);
        rimFilter.frequency.exponentialRampToValueAtTime(420, now + totalVortexDur);
        rimFilter.Q.value = 2.4;

        const rimGain = ctx.createGain();
        rimGain.gain.setValueAtTime(0.0001, now);
        rimGain.gain.exponentialRampToValueAtTime(0.09, now + 2.6);
        rimGain.gain.linearRampToValueAtTime(0.13, now + 6.0);
        rimGain.gain.linearRampToValueAtTime(0.06, now + 10.5);
        rimGain.gain.exponentialRampToValueAtTime(0.0001, now + totalVortexDur);

        rimNoise.connect(rimFilter);
        rimFilter.connect(rimGain);
        rimGain.connect(master);
        rimNoise.start(now);
        rimNoise.stop(now + totalVortexDur + 0.1);

        // 4. Glassy Harmonic Resolve Chord (11.8s -> 14.0s: D5 -> A4)
        const chimeT = now + 11.8;
        const chime = ctx.createOscillator();
        chime.type = 'triangle';
        chime.frequency.setValueAtTime(587.33, chimeT); // D5
        chime.frequency.exponentialRampToValueAtTime(440.0, chimeT + 1.5); // A4

        const chimeGain = ctx.createGain();
        chimeGain.gain.setValueAtTime(0.0001, chimeT);
        chimeGain.gain.exponentialRampToValueAtTime(0.10, chimeT + 0.08);
        chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + totalVortexDur);

        chime.connect(chimeGain);
        chimeGain.connect(master);
        chime.start(chimeT);
        chime.stop(now + totalVortexDur + 0.1);

        setTimeout(() => {
            try {
                subHum.disconnect();
                subGain.disconnect();
                breathLfo.disconnect();
                breathDepth.disconnect();
                bodyNoise.disconnect();
                bodyFilter.disconnect();
                bodyGain.disconnect();
                rimNoise.disconnect();
                rimFilter.disconnect();
                rimGain.disconnect();
                chime.disconnect();
                chimeGain.disconnect();
                master.disconnect();
            } catch (_) {}
        }, (totalVortexDur + 0.2) * 1000);
        return;
    }

    if (motionStyle === 5) {
        // -- Starling Murmuration Flock Synthesizer (~14s) --
        // Stereo Doppler Panner -> Collective Wing-Beat Air Rush (AM-modulated) ->
        // High Feather Whisper -> Timed Falcon Dive Whooshes -> Roosting Wind-Down
        const totalMurDur = 14.0;
        const pat = (s && s.pattern) || {};
        const pSign = (pat.flockLaunchDir != null && pat.flockLaunchDir < 0) ? -1.0 : 1.0;
        const swirlSign = (pat.flockSwirlDir != null && pat.flockSwirlDir < 0) ? -1.0 : 1.0;
        const strike1T = (pat.flockStrike1T != null) ? pat.flockStrike1T : 3.8;
        const strike2T = (pat.flockStrike2T != null) ? pat.flockStrike2T : 7.2;

        // Stereo Panner (tracks sweeping flock passes across the stage)
        const panner = (typeof ctx.createStereoPanner === 'function') ? ctx.createStereoPanner() : null;
        if (panner) {
            panner.pan.setValueAtTime(-0.55 * pSign, now);
            panner.pan.linearRampToValueAtTime(0.65 * pSign, now + 3.2);
            panner.pan.linearRampToValueAtTime(-0.60 * pSign * swirlSign, now + 6.5);
            panner.pan.linearRampToValueAtTime(0.50 * pSign, now + 9.5);
            panner.pan.linearRampToValueAtTime(0.0, now + 12.5);
            panner.connect(master);
        }
        const audioOut = panner || master;

        // 1. Collective Wing-Beat & Airframe Rush (bandpass noise + rhythmic flutter LFO)
        const wingRush = ctx.createBufferSource();
        wingRush.buffer = createNoiseBuffer(ctx);
        wingRush.loop = true;

        const wingFilt = ctx.createBiquadFilter();
        wingFilt.type = 'bandpass';
        wingFilt.frequency.setValueAtTime(190, now);
        wingFilt.frequency.linearRampToValueAtTime(480, now + 2.2);   // Take-off lift
        wingFilt.frequency.linearRampToValueAtTime(620, now + 5.2);   // High-speed banking pass
        wingFilt.frequency.linearRampToValueAtTime(420, now + 9.2);   // Cruise weave
        wingFilt.frequency.linearRampToValueAtTime(220, now + 12.0);  // Roosting descent
        wingFilt.frequency.exponentialRampToValueAtTime(75, now + totalMurDur);
        wingFilt.Q.value = 1.25;

        const wingGain = ctx.createGain();
        wingGain.gain.setValueAtTime(0.0001, now);
        wingGain.gain.exponentialRampToValueAtTime(0.22, now + 1.8);
        wingGain.gain.linearRampToValueAtTime(0.30, now + 5.0);
        wingGain.gain.linearRampToValueAtTime(0.24, now + 9.5);
        wingGain.gain.linearRampToValueAtTime(0.10, now + 12.0);
        wingGain.gain.exponentialRampToValueAtTime(0.0001, now + totalMurDur);

        // Wing-flutter AM LFO (~7.5 -> 10.5 -> 5.0 Hz)
        const wingLfo = ctx.createOscillator();
        wingLfo.type = 'sine';
        wingLfo.frequency.setValueAtTime(7.5, now);
        wingLfo.frequency.linearRampToValueAtTime(10.5, now + 5.0);
        wingLfo.frequency.linearRampToValueAtTime(5.0, now + 12.0);

        const wingLfoDepth = ctx.createGain();
        wingLfoDepth.gain.setValueAtTime(0.05, now);
        wingLfoDepth.gain.linearRampToValueAtTime(0.09, now + 5.0);
        wingLfoDepth.gain.linearRampToValueAtTime(0.01, now + 12.0);

        wingLfo.connect(wingLfoDepth);
        wingLfoDepth.connect(wingGain.gain);

        wingRush.connect(wingFilt);
        wingFilt.connect(wingGain);
        wingGain.connect(audioOut);
        wingRush.start(now);
        wingRush.stop(now + totalMurDur + 0.1);
        wingLfo.start(now);
        wingLfo.stop(now + totalMurDur + 0.1);

        // 2. High-Frequency Feather Whisper (crisp airy shimmer during turns)
        const featherAir = ctx.createBufferSource();
        featherAir.buffer = createNoiseBuffer(ctx);
        featherAir.loop = true;

        const featherFilt = ctx.createBiquadFilter();
        featherFilt.type = 'bandpass';
        featherFilt.frequency.setValueAtTime(1350, now);
        featherFilt.frequency.linearRampToValueAtTime(2200, now + 4.5);
        featherFilt.frequency.linearRampToValueAtTime(1600, now + 9.5);
        featherFilt.frequency.exponentialRampToValueAtTime(600, now + totalMurDur);
        featherFilt.Q.value = 1.8;

        const featherGain = ctx.createGain();
        featherGain.gain.setValueAtTime(0.0001, now);
        featherGain.gain.exponentialRampToValueAtTime(0.07, now + 2.0);
        featherGain.gain.linearRampToValueAtTime(0.11, now + 5.0);
        featherGain.gain.linearRampToValueAtTime(0.04, now + 11.5);
        featherGain.gain.exponentialRampToValueAtTime(0.0001, now + totalMurDur);

        featherAir.connect(featherFilt);
        featherFilt.connect(featherGain);
        featherGain.connect(audioOut);
        featherAir.start(now);
        featherAir.stop(now + totalMurDur + 0.1);

        // 3. Falcon Dive Whooshes (synced to the two predator strike windows)
        const diveNodes = [];
        [strike1T, strike2T].forEach((strikeT) => {
            const t0 = now + Math.max(0.2, strikeT - 0.15);
            const diveDur = 0.75;
            const diveSrc = ctx.createBufferSource();
            diveSrc.buffer = createNoiseBuffer(ctx);
            diveSrc.loop = true;

            const diveFilt = ctx.createBiquadFilter();
            diveFilt.type = 'bandpass';
            diveFilt.frequency.setValueAtTime(1800, t0);
            diveFilt.frequency.exponentialRampToValueAtTime(340, t0 + diveDur);
            diveFilt.Q.value = 2.0;

            const diveGain = ctx.createGain();
            diveGain.gain.setValueAtTime(0.0001, t0);
            diveGain.gain.exponentialRampToValueAtTime(0.24, t0 + 0.18);
            diveGain.gain.exponentialRampToValueAtTime(0.0001, t0 + diveDur);

            diveSrc.connect(diveFilt);
            diveFilt.connect(diveGain);
            diveGain.connect(audioOut);
            diveSrc.start(t0);
            diveSrc.stop(t0 + diveDur + 0.05);
            diveNodes.push(diveSrc, diveFilt, diveGain);
        });

        setTimeout(() => {
            try {
                wingRush.disconnect();
                wingFilt.disconnect();
                wingGain.disconnect();
                wingLfo.disconnect();
                wingLfoDepth.disconnect();
                featherAir.disconnect();
                featherFilt.disconnect();
                featherGain.disconnect();
                diveNodes.forEach(n => n.disconnect());
                if (panner) panner.disconnect();
                master.disconnect();
            } catch (_) {}
        }, (totalMurDur + 0.2) * 1000);
        return;
    }

    // -- Multi-Layer Explosion Synthesizer (EXPLODE & Default) --
    const explosionDur = Math.max(1.8, dur);

    // 1. Initial Shockwave Detonation Crack (Transient Noise Burst)
    const crackNoise = ctx.createBufferSource();
    crackNoise.buffer = createNoiseBuffer(ctx);

    const crackFilter = ctx.createBiquadFilter();
    crackFilter.type = 'bandpass';
    crackFilter.frequency.setValueAtTime(1200, now);
    crackFilter.frequency.exponentialRampToValueAtTime(180, now + 0.25);
    crackFilter.Q.value = 1.2;

    const crackGain = ctx.createGain();
    crackGain.gain.setValueAtTime(0.75, now);
    crackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    crackNoise.connect(crackFilter);
    crackFilter.connect(crackGain);
    crackGain.connect(master);
    crackNoise.start(now);
    crackNoise.stop(now + 0.4);

    // 2. Rolling Blast Wave & Expanding Fireball Rumble (Low-Pass Noise)
    const rumbleNoise = ctx.createBufferSource();
    rumbleNoise.buffer = createNoiseBuffer(ctx);
    rumbleNoise.loop = true;

    const rumbleFilter = ctx.createBiquadFilter();
    rumbleFilter.type = 'lowpass';
    rumbleFilter.frequency.setValueAtTime(450, now);
    rumbleFilter.frequency.exponentialRampToValueAtTime(65, now + explosionDur);

    const rumbleGain = ctx.createGain();
    rumbleGain.gain.setValueAtTime(0.65, now);
    rumbleGain.gain.exponentialRampToValueAtTime(0.0001, now + explosionDur);

    rumbleNoise.connect(rumbleFilter);
    rumbleFilter.connect(rumbleGain);
    rumbleGain.connect(master);
    rumbleNoise.start(now);
    rumbleNoise.stop(now + explosionDur + 0.05);

    // 3. Deep Detonation Sub-Bass Impact Boom (Pitch-dropping sub-bass)
    const subOsc = ctx.createOscillator();
    subOsc.type = type || 'sine';
    subOsc.frequency.setValueAtTime(Math.max(pitch, 120), now);
    subOsc.frequency.exponentialRampToValueAtTime(26, now + Math.min(1.2, explosionDur));

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.70, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + explosionDur);

    subOsc.connect(subGain);
    subGain.connect(master);
    subOsc.start(now);
    subOsc.stop(now + explosionDur + 0.05);

    setTimeout(() => {
        try {
            crackNoise.disconnect();
            crackFilter.disconnect();
            crackGain.disconnect();
            rumbleNoise.disconnect();
            rumbleFilter.disconnect();
            rumbleGain.disconnect();
            subOsc.disconnect();
            subGain.disconnect();
            master.disconnect();
        } catch (_) {}
    }, (explosionDur + 0.1) * 1000);
}


