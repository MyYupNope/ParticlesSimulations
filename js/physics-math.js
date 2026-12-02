// ---------------------------------------------
// Physics Math Kernel — Shared Calculation Engine
// ---------------------------------------------
// Single source of truth for all particle kinematic trajectories and parametric models.
// Shared across both the Web Worker thread and the main-thread CPU fallback.

export function tornadoRadius(u, p) {
    const bottom = p.funnelBottom || -20;
    const height = p.funnelHeight || 40;
    const waistU = (p.funnelWaistT != null) ? p.funnelWaistT : (p.funnelWaistU || 0.42);
    const rTail = (p.funnelTailRadius != null) ? p.funnelTailRadius : 0.8;
    const rWaist = (p.funnelWaistRadius != null) ? p.funnelWaistRadius : 3.5;
    const rCrown = (p.funnelCrownRadius != null) ? p.funnelCrownRadius : 22.0;
    const crownExp = p.funnelCrownExp || 1.4;

    if (u <= waistU) {
        const t = u / Math.max(0.01, waistU);
        return rTail + (rWaist - rTail) * (t * t);
    } else {
        const t = (u - waistU) / Math.max(0.01, 1 - waistU);
        return rWaist + (rCrown - rWaist) * Math.pow(t, crownExp);
    }
}

const EXP_NEG_2_8 = 0.06081006264583979; // Math.exp(-2.8)

export function evaluateTornadoParticle(i, hx, hy, hz, u, fx, fz, cd, elapsed, pattern, out) {
    const radiusFunnel = tornadoRadius(u, pattern);
    const baseAngle = Math.atan2(fz, fx);
    const r0 = Math.sqrt(hx * hx + hz * hz);

    const t1 = 3.5;                              // Phase 1: Generation & Ground Accretion (0 -> 3.5s)
    const t2 = pattern.vortexDuration || 4.5;    // Phase 2: Organic Ascent & Funnel Growth (3.5 -> 8.0s)
    const t3 = pattern.equilibriumDuration || 3.5;// Phase 3: Maturity & Dynamic Equilibrium (8.0 -> 11.5s)
    const t4 = 3.5;                              // Phase 4: Dissipation & Smooth Return (11.5 -> 15.0s)

    const discRadius = 14.0 + 0.55 * r0;
    const fBottom = pattern.funnelBottom || -22;
    const fHeight = pattern.funnelHeight || 46;

    // Multi-harmonic organic surface ripples (non-cone irregular surface)
    const ripple1 = 0.12 * Math.sin(3.0 * baseAngle - 4.2 * elapsed + 2.5 * u);
    const ripple2 = 0.08 * Math.cos(5.0 * baseAngle + 6.0 * elapsed - 3.8 * u);
    const ripple3 = 0.06 * Math.sin(elapsed * 7.5 + i * 0.03);
    const sheathRipple = 1.0 + ripple1 + ripple2 + ripple3;

    const diffSpin = (4.0 + 15.0 / (r0 + 4.5)) * cd;
    const vortexSpin = ((pattern.spinSpeed || 5.2) * 2.8 + 4.5 * (1.0 - u)) * cd;

    if (elapsed < t1) {
        // -- 1) Generation and Ground Phase (Phase 1: Accretion Revolution) --
        const p1 = elapsed / t1;
        const e1 = p1 * p1 * p1 * (p1 * (p1 * 6.0 - 15.0) + 10.0); // Smooth quintic Hermite
        const rDisc = (1.0 - e1) * r0 + e1 * discRadius;

        // Continuous angular integral (strictly increasing omega > 0)
        const angle1 = baseAngle + diffSpin * (0.6 * elapsed + 0.2 * (elapsed * elapsed / t1));

        const rx = Math.cos(angle1) * rDisc;
        const ry = (1.0 - e1) * hy + e1 * (fBottom + 0.022 * rDisc * rDisc + 3.0 * (u - 0.5));
        const rz = Math.sin(angle1) * rDisc;
        if (out) { out.x = rx; out.y = ry; out.z = rz; return out; }
        return { x: rx, y: ry, z: rz };
    } else if (elapsed < t1 + t2) {
        // -- 2) Ascent and Funnel Growth Phase (Phase 2: Vertical Funnel Vortex) --
        const tau = elapsed - t1;
        const p2 = tau / t2;
        const eLift = p2 * p2 * (3.0 - 2.0 * p2);

        // Continuous angular integral (accelerating vortex, never stalls)
        const angleAtEnd1 = baseAngle + diffSpin * (0.8 * t1);
        const integral2 = tau + (0.6 * t2 / Math.PI) * (1.0 - Math.cos(Math.PI * tau / t2));
        const angle2 = angleAtEnd1 + vortexSpin * 1.25 * integral2;

        const currentR = (1.0 - eLift) * discRadius + eLift * (radiusFunnel * sheathRipple);
        const axisX = 2.8 * Math.sin(1.8 * elapsed + 2.2 * u) * u * eLift;
        const axisZ = 2.4 * Math.cos(1.5 * elapsed + 1.8 * u) * u * eLift;

        const rx = axisX + Math.cos(angle2) * currentR;
        const ry = (1.0 - eLift) * (fBottom + 0.022 * discRadius * discRadius) + eLift * (fBottom + fHeight * u) + 5.5 * Math.sin(p2 * Math.PI) * u;
        const rz = axisZ + Math.sin(angle2) * currentR;
        if (out) { out.x = rx; out.y = ry; out.z = rz; return out; }
        return { x: rx, y: ry, z: rz };
    } else if (elapsed < t1 + t2 + t3) {
        // -- 3) Maturity and Dynamic Equilibrium (Phase 3: Centrifugal Expansion) --
        const tau3 = elapsed - (t1 + t2);
        const p3 = tau3 / t3;
        const bloom = 1.0 + 0.75 * Math.sin(Math.PI * p3) + 0.35 * p3;

        // Continuous angular integral (mature roaring vortex)
        const angleAtEnd1 = baseAngle + diffSpin * (0.8 * t1);
        const integral2End = t2 + (1.2 * t2 / Math.PI);
        const angleAtEnd2 = angleAtEnd1 + vortexSpin * 1.25 * integral2End;
        const integral3 = tau3 - (0.2 / 2.4) * (Math.cos(2.4 * tau3) - 1.0);
        const angle3 = angleAtEnd2 + vortexSpin * 1.1 * integral3;

        const currentR3 = (radiusFunnel * sheathRipple) * bloom;
        const axisX3 = 2.8 * Math.sin(1.8 * (t1 + t2) + 2.2 * u) * u * (1.0 - 0.4 * p3);
        const axisZ3 = 2.4 * Math.cos(1.5 * (t1 + t2) + 1.8 * u) * u * (1.0 - 0.4 * p3);

        const rx = axisX3 + Math.cos(angle3) * currentR3;
        const ry = fBottom + fHeight * u + (1.0 - p3) * 2.0 * u;
        const rz = axisZ3 + Math.sin(angle3) * currentR3;
        if (out) { out.x = rx; out.y = ry; out.z = rz; return out; }
        return { x: rx, y: ry, z: rz };
    } else {
        // -- 4) Dissipation Phase (Phase 4: High-Energy Dissipation & Smooth Return) --
        const tau4 = elapsed - (t1 + t2 + t3);
        const p4 = Math.min(1.0, tau4 / t4);

        // Continuous angular integral (sustained non-stalling rotation right up to home)
        const angleAtEnd1 = baseAngle + diffSpin * (0.8 * t1);
        const integral2End = t2 + (1.2 * t2 / Math.PI);
        const angleAtEnd2 = angleAtEnd1 + vortexSpin * 1.25 * integral2End;
        const integral3End = t3 - (0.2 / 2.4) * (Math.cos(2.4 * t3) - 1.0);
        const angleAtEnd3 = angleAtEnd2 + vortexSpin * 1.1 * integral3End;
        const integral4 = 0.85 * tau4 - 0.275 * (tau4 * tau4 / t4);
        const angle4 = angleAtEnd3 + vortexSpin * 1.1 * integral4;

        const reverseFunnelR = (radiusFunnel * sheathRipple) * (1.0 - p4) + discRadius * p4;
        const reverseFunnelY = (fBottom + fHeight * u) * (1.0 - p4) + (fBottom + 0.022 * discRadius * discRadius + 3.0 * (u - 0.5)) * p4;

        const revDiscX = Math.cos(angle4) * reverseFunnelR;
        const revDiscY = reverseFunnelY;
        const revDiscZ = Math.sin(angle4) * reverseFunnelR;

        const returnProg = 0.35 * p4 + 0.65 * Math.pow(p4, 2.2);
        const rx = (1.0 - returnProg) * revDiscX + returnProg * hx;
        const ry = (1.0 - returnProg) * revDiscY + returnProg * hy;
        const rz = (1.0 - returnProg) * revDiscZ + returnProg * hz;
        if (out) { out.x = rx; out.y = ry; out.z = rz; return out; }
        return { x: rx, y: ry, z: rz };
    }
}

export function evaluateBreezeParticle(i, hx, hy, hz, cd, elapsed, breezeConfig, out) {
    const b = breezeConfig || {};
    const gx = (b.blowDir != null) ? b.blowDir : 1.0;
    const intensity = (b.intensity != null) ? b.intensity : 1.0;
    const turbAmp = (b.turbAmp != null) ? b.turbAmp : (0.85 + 0.45 * intensity);
    const billowFreq = (b.billowFreq != null) ? b.billowFreq : 0.22;
    const windTilt = (b.windTilt != null) ? b.windTilt : 0.0;

    const t1 = 2.5;  // Phase 1: Gentle Rustle & Elastic Foliage Sway (0.0 -> 2.5s)
    const t2 = 4.5;  // Phase 2: Augmented Wind Surge & Multi-Tier Dispersal (2.5 -> 7.0s)
    const t3 = 2.8;  // Phase 3: Calming Tailwind & Alignment (7.0 -> 9.8s)
    const t4 = 2.2;  // Phase 4: Harmonic Parachute Landing (9.8 -> 12.0s)

    const p1h = ((i * 37.119) % 100.0) / 100.0;
    const p2h = ((i * 61.19) % 100.0) / 100.0;
    const p3h = ((i * 83.11) % 100.0) / 100.0;
    const p4h = ((i * 53.17) % 100.0) / 100.0;

    const te = elapsed * cd;

    // Phase 1: In-place aero-elastic sway & strictly upward leaf flutter (Py >= hy always)
    let rampIn = Math.min(1.0, elapsed / 0.6);
    rampIn = rampIn * rampIn * (3.0 - 2.0 * rampIn);

    const cantilever = Math.pow(Math.max(0.0, (hy + 12.0) / 24.0), 1.3);
    const swayWave = 2.2 * Math.sin(2.8 * te - 0.12 * hx + p1h * 1.5) + 0.8 * Math.sin(5.5 * te + p2h * 3.14159);
    const sway = cantilever * swayWave * gx * intensity * rampIn;
    const flutterUp = Math.abs(Math.sin(8.5 * te + p4h * 6.28)) * 0.45 * cantilever * intensity * rampIn;
    const depthWaft = Math.sin(1.8 * te + p1h * 6.28) * 1.5 * cantilever * intensity * rampIn;

    let Px = hx + sway;
    let Py = hy + flutterUp; // Guaranteed >= hy
    let Pz = hz + depthWaft;

    // Phase 2 & 3: Wind surge dispersal (2.5 -> 9.8s) with peeling arrival wave
    if (elapsed > t1) {
        const tauDisperse = elapsed - t1;
        const sweepCoord = (gx > 0.0) ? (hx + 45.0) : (45.0 - hx);
        const peelDelay = sweepCoord * 0.008 + p2h * 0.35 + p3h * 0.15;
        const ltSurge = Math.max(0.0, tauDisperse - peelDelay);
        let pSurge = Math.min(1.0, ltSurge / 1.2);
        pSurge = pSurge * pSurge * (3.0 - 2.0 * pSurge);

        const surgeActiveDur = t2 + t3;
        const uFlight = Math.min(1.0, ltSurge / surgeActiveDur);
        const sDist = (uFlight * (2.0 - uFlight));
        const flightTimeEnv = Math.sin(Math.min(Math.PI, uFlight * Math.PI));

        if (pSurge > 0.0) {
            const strata = p1h;
            const rockFreq = 3.2 + p3h * 1.8;
            const rockAngle = rockFreq * te + p2h * 6.28;

            let driftX = 0, driftY = 0, driftZ = 0;

            if (strata < 0.45) {
                // Highly Turbulent Canopy Streamers (Anti-Blob, Elongated Vortex Ribbons)
                const speedVar = 0.70 + 0.60 * p3h + 0.30 * Math.sin(0.15 * hx + p1h * 6.28);
                const maxDist = (30.0 + 10.0 * p2h) * intensity * speedVar;
                driftX = gx * (maxDist * sDist);

                // Multi-harmonic vertical vortex waves with positive thermal lift
                const waveY1 = (4.0 + 4.5 * p2h) * Math.sin(billowFreq * (hx + gx * driftX * 0.35) - 2.8 * te + p1h * 6.28);
                const waveY2 = (1.5 + 1.2 * p4h) * Math.sin(0.35 * hx - 4.2 * te + p3h * 6.28);
                const baseLift = (6.0 + 8.0 * p3h) * flightTimeEnv;
                driftY = Math.max(0.0, baseLift + (waveY1 + waveY2) * flightTimeEnv * turbAmp);

                // Broad 3D depth eddy swirling across the camera plane
                const waveZ1 = (4.0 + 4.5 * p4h) * Math.cos(billowFreq * (hx + gx * driftX * 0.3) - 2.4 * te + p2h * 6.28);
                const waveZ2 = 1.6 * Math.sin(6.5 * te + p1h * 6.28);
                driftZ = (waveZ1 + waveZ2) * flightTimeEnv * turbAmp;
            } else if (strata < 0.82) {
                // Mid-Air Tumbling Leaves: 3D pendulum rocking and strictly upward buoyant lift
                const speedVar = 0.80 + 0.40 * p4h;
                const maxDist = (22.0 + 7.0 * p3h) * intensity * speedVar;
                const rockX = Math.sin(rockAngle) * (2.0 + 1.0 * p1h) * (1.0 - uFlight * 0.6);
                driftX = gx * (maxDist * sDist + rockX);

                const rockY = Math.abs(Math.cos(rockAngle)) * (4.5 + 3.0 * p4h) * flightTimeEnv;
                const flutterLift = Math.abs(Math.sin(3.0 * te + p2h * 6.28)) * 1.5 * flightTimeEnv * turbAmp;
                driftY = rockY + flutterLift;

                driftZ = Math.sin(rockAngle * 0.75 + p1h * 6.28) * (3.5 + 2.0 * p2h) * flightTimeEnv * turbAmp;
            } else {
                // Ground Skitterers: Gliding & skipping above starting height
                const maxDist = (18.0 + 5.0 * p2h) * intensity;
                driftX = gx * (maxDist * sDist);
                driftY = Math.abs(Math.sin(rockAngle * 1.5)) * (1.8 + 1.0 * p3h) * (1.0 - uFlight * 0.6);
                driftZ = Math.sin(rockAngle * 0.5) * (2.0 + 0.8 * p4h) * (1.0 - uFlight * 0.6);
            }

            // Blend sway into dispersed flight
            Px = Px + driftX * pSurge;
            Py = Py + driftY * pSurge;
            Pz = Pz + driftZ * pSurge;
        }
    }

    // Strict non-descending invariant: particles NEVER drop below their starting height hy
    Py = Math.max(hy, Py);

    // Phase 4: Precision Harmonic Parachute Landing (9.8 -> 12.0s)
    let rx = Px, ry = Py, rz = Pz;
    if (elapsed >= (t1 + t2 + t3)) {
        const tau4 = elapsed - (t1 + t2 + t3);
        const st = p2h * 0.20;
        let q = Math.max(0.0, Math.min(1.0, (tau4 - st) / (t4 - st)));
        const e4 = q * q * q * (q * (q * 6.0 - 15.0) + 10.0);
        rx = Px + (hx - Px) * e4;
        ry = Py + (hy - Py) * e4;
        rz = Pz + (hz - Pz) * e4;
    }

    // Final safety clamp: Py >= hy ALWAYS
    ry = Math.max(hy, ry);

    if (out) { out.x = rx; out.y = ry; out.z = rz; return out; }
    return { x: rx, y: ry, z: rz };
}

export function evaluateExplosionParticle(ox, oy, oz, rx, ry, rz, maxDist, expDur, driftDur, contrDur, elapsed, out) {
    const tDrift = (driftDur !== undefined && driftDur !== null && driftDur > 0.0) ? driftDur : 3.0;
    const peakProg = (1.0 - EXP_NEG_2_8) * 0.82 + 0.18;
    const vLatest = (2.8 * EXP_NEG_2_8 * 0.82 + 0.18) / Math.max(0.1, expDur);
    const driftPeakProg = peakProg + vLatest * tDrift * 0.78;

    let dist;
    if (elapsed < expDur) {
        const u = elapsed / expDur;
        dist = ((1.0 - Math.exp(-2.8 * u)) * 0.82 + 0.18 * u) * maxDist;
    } else if (elapsed < expDur + tDrift) {
        const dtDrift = elapsed - expDur;
        const driftRatio = dtDrift / Math.max(0.01, tDrift);
        const prog = peakProg + vLatest * dtDrift * (1.0 - 0.22 * driftRatio);
        dist = prog * maxDist;
    } else {
        const v = Math.min(1.0, Math.max(0.0, (elapsed - (expDur + tDrift)) / Math.max(0.1, contrDur)));
        // Fast increasingly accelerated in-fall return
        const returnProg = Math.max(0.0, 1.0 - Math.pow(v, 2.4));
        dist = driftPeakProg * returnProg * maxDist;
    }

    const px = ox + rx * dist;
    const py = oy + ry * dist;
    const pz = oz + rz * dist;
    if (out) { out.x = px; out.y = py; out.z = pz; return out; }
    return { x: px, y: py, z: pz };
}

export function evaluateKineticParticle(i, hx, hy, hz, cd, elapsed, kineticConfig, out) {
    const totalDur = 7.5;
    const p = Math.min(1.0, Math.max(0.0, elapsed / totalDur));

    // Wave travels smoothly and continuously all the way across the entire object (-48 to +48)
    const xPeel = -48.0 + 96.0 * p;

    // Peeling wave distance function (slanted surf angle)
    const dPeel = (hx + 0.25 * hy) - xPeel;
    const tubeWidth = 9.2; // Crisp, well-defined wave tube

    // Gaussian wave packet envelope - strictly local to the wave front
    const env = Math.exp(-(dPeel * dPeel) / (2.0 * tubeWidth * tubeWidth));

    // Smooth temporal envelope: clean entrance on left, smooth exit on right
    const timeEnv = Math.sin(Math.PI * p);
    const waveEnv = env * (0.35 + 0.65 * timeEnv);

    // Continuous wave phase angle
    const theta = (Math.PI * dPeel) / (2.0 * tubeWidth);
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);

    // Dynamic wave height with curling crest
    const waveHeight = 16.0;

    // Vertical blend for top lip curling
    const lipBlend = 0.5 + 0.5 * Math.tanh(hy / 8.0);

    // Trochoidal wave profile: steep crest, wide trough
    const baseWaveZ = waveHeight * (cosT - 0.30 * Math.sin(2.0 * theta));
    const curlZ = 5.0 * lipBlend * Math.max(0.0, cosT);
    const curlY = -3.5 * lipBlend * Math.max(0.0, sinT);

    // All motion is strictly bound to the active wave envelope (env) so resting areas stay 100% crisp
    const deltaZ = waveEnv * (baseWaveZ + curlZ);
    const deltaY = waveEnv * ((waveHeight * 0.14) * sinT + curlY);
    const deltaX = -waveEnv * (waveHeight * 0.06) * sinT;

    const px = hx + deltaX;
    const py = hy + deltaY;
    const pz = hz + deltaZ;
    if (out) { out.x = px; out.y = py; out.z = pz; return out; }
    return { x: px, y: py, z: pz };
}

// ---------------------------------------------
// Style 4: TORUS — Poloidal Vortex Ring
// ---------------------------------------------
// Timeline (must match CONFIG.presets.TORUS, totalExplosionDuration, and audio):
//   Phase 1 Iris Fold   0.0 ->  2.6s  message folds radially into a rolling vortex ring
//   Phase 2 Vortex Roll 2.6 ->  9.2s  continuous inside-out poloidal turnover,
//                                     Bernoulli throat speedup, breathing Kelvin waves
//   Phase 3 Unfurl      9.2 -> 11.8s  ring widens, flattens tube, levels to face camera
//   Phase 4 Return     11.8 -> 14.0s  azimuth-staggered quintic crystallization home
// All per-particle variation derives from home coordinates & index hashes, so the
// function stays stateless and identical on the GPU shader, Web Worker, and CPU.

export function evaluateTorusParticle(i, hx, hy, hz, cd, elapsed, cfg, out) {
    const t1 = 2.6;
    const t2 = 6.6;
    const t3 = 2.6;
    const t4 = 2.2;

    const p1h = ((i * 37.119) % 100.0) / 100.0;
    const p2h = ((i * 61.19) % 100.0) / 100.0;
    const p3h = ((i * 83.11) % 100.0) / 100.0;
    const p4h = ((i * 53.17) % 100.0) / 100.0;

    // Torus Major & Minor Dimensions (auto-calibrated from camera frustum)
    const scale = (cfg && cfg.knotScale > 0) ? cfg.knotScale : 14.5;
    const R0 = scale * 0.92;
    const rBase = scale * 0.44;
    const rShell = rBase * (0.86 + 0.28 * Math.sqrt(p3h));

    // Uniform toroidal & poloidal distribution (eliminates aspect-ratio clumping/hotspots)
    const theta0 = p1h * 6.283185307179586;
    const phi0 = p2h * 6.283185307179586;
    const rHome = Math.sqrt(hx * hx + hy * hy);
    const normR = Math.max(0.0, Math.min(1.0, rHome / Math.max(1.0, scale * 1.4)));

    // Continuous C1 poloidal angular integral (never stalls; accelerates through Phase 2)
    const omegaPhi = 2.35 * cd;
    let intPhi;
    if (elapsed < t1) {
        intPhi = omegaPhi * (0.40 * elapsed + 0.30 * (elapsed * elapsed / t1));
    } else if (elapsed < t1 + t2) {
        const tau2 = elapsed - t1;
        intPhi = omegaPhi * (0.70 * t1 + tau2);
    } else if (elapsed < t1 + t2 + t3) {
        const tau3 = elapsed - (t1 + t2);
        intPhi = omegaPhi * (0.70 * t1 + t2 + tau3 - 0.325 * (tau3 * tau3 / t3));
    } else {
        const tau4 = elapsed - (t1 + t2 + t3);
        intPhi = omegaPhi * (0.70 * t1 + t2 + 0.675 * t3 + 0.35 * tau4);
    }

    const phi = phi0 + intPhi;
    // Bernoulli throat speedup: slower at outer rim (cos=+1), faster through inner eye (cos=-1)
    const phiEff = phi - 0.24 * Math.sin(phi);

    // Smooth azimuthal swirl around the ring
    const omegaTheta = 0.50 * cd;
    const theta = theta0 + omegaTheta * elapsed;

    // Global coherent phase envelopes (shared by all particles so the ring never tears)
    const p1 = Math.max(0.0, Math.min(1.0, elapsed / t1));
    const e1 = p1 * p1 * p1 * (p1 * (p1 * 6.0 - 15.0) + 10.0);

    const u2 = Math.max(0.0, Math.min(1.0, (elapsed - t1) / t2));
    const kelvinEnv = Math.sin(3.14159265 * u2);

    const p3 = Math.max(0.0, Math.min(1.0, (elapsed - (t1 + t2)) / t3));
    const e3 = p3 * p3 * (3.0 - 2.0 * p3);

    // Breathing major/minor radii + unfurl widening in Phase 3
    const breath = 1.0 + 0.08 * Math.sin(2.1 * (elapsed - t1)) * kelvinEnv;
    const R = R0 * breath * (1.0 + 0.16 * e3);
    const rTube = rShell * (1.0 - 0.45 * e3);

    // Coherent traveling Kelvin-wave modes (m=3, m=5) + poloidal roll rib
    const kelvinR = (0.11 * Math.sin(3.0 * theta - 2.4 * elapsed)
        + 0.08 * Math.sin(2.0 * phiEff)
        + 0.05 * Math.cos(5.0 * theta + 3.2 * elapsed - phiEff)) * kelvinEnv;
    const kelvinZ = 0.10 * Math.cos(3.0 * theta - 2.2 * elapsed + 0.6) * kelvinEnv;

    const rLocal = rTube * (1.0 + kelvinR);
    const ringR = R + rLocal * Math.cos(phiEff);
    const localX = ringR * Math.cos(theta);
    const localY = ringR * Math.sin(theta);
    const localZ = rLocal * Math.sin(phiEff) + scale * kelvinZ;

    // Coherent 3D gimbal precession: tilts ~38 deg so the open vortex eye stays visible
    // throughout the entire 360-degree precession without ever flipping edge-on.
    const tiltEnv = e1 * (1.0 - e3);
    const tiltAngle = tiltEnv * (0.64 + 0.12 * Math.sin(0.95 * elapsed));
    const cT = Math.cos(tiltAngle), sT = Math.sin(tiltAngle);

    const yawU = Math.max(0.0, Math.min(1.0, (elapsed - t1) / (t2 + t3)));
    const yawS = yawU * yawU * yawU * (yawU * (yawU * 6.0 - 15.0) + 10.0);
    const precessA = 6.283185307179586 * yawS;
    const cP = Math.cos(precessA), sP = Math.sin(precessA);

    // Tilt around X, then precess tilted normal 360 deg around Z
    const px = localX;
    const py = localY * cT - localZ * sT;
    const pz = localY * sT + localZ * cT;

    const tx = px * cP - py * sP;
    const ty = px * sP + py * cP;
    const tz = pz;

    let finalX, finalY, finalZ;
    if (elapsed < t1) {
        // Phase 1: Radial iris fold onto the vortex ring
        const swirlAngle = 0.85 * cd * Math.sin(3.14159265 * e1);
        const cS = Math.cos(swirlAngle), sS = Math.sin(swirlAngle);
        const sx = hx * cS - hy * sS;
        const sy = hx * sS + hy * cS;
        const sz = hz + 0.14 * scale * Math.sin(3.14159265 * e1) * (0.5 - normR);

        finalX = sx + (tx - sx) * e1;
        finalY = sy + (ty - sy) * e1;
        finalZ = sz + (tz - sz) * e1;
    } else if (elapsed < t1 + t2 + t3) {
        // Phases 2 & 3: Active vortex roll & unfurl
        finalX = tx;
        finalY = ty;
        finalZ = tz;
    } else {
        // Phase 4: Azimuth-staggered quintic crystallization back home
        const tau4 = elapsed - (t1 + t2 + t3);
        const st4 = (0.5 + 0.5 * Math.sin(theta0)) * 0.22;
        const q = Math.max(0.0, Math.min(1.0, (tau4 - st4) / (t4 - st4)));
        const e4 = q * q * q * (q * (q * 6.0 - 15.0) + 10.0);

        finalX = tx + (hx - tx) * e4;
        finalY = ty + (hy - ty) * e4;
        finalZ = tz + (hz - tz) * e4;
    }

    if (out) { out.x = finalX; out.y = finalY; out.z = finalZ; return out; }
    return { x: finalX, y: finalY, z: finalZ };
}

// ---------------------------------------------
// Style 5: MURMURATION — Emergent 3D Spatial-Grid Boids Flock
// ---------------------------------------------
// Stateful O(N) Eulerian-Lagrangian Boids simulation executed identically on
// the physics Web Worker and the main-thread CPU fallback (Style 5 bypasses GPU
// vertex kinematics so every bird carries persistent 3D position & velocity).
//
// Timeline (must match CONFIG.presets.MURMURATION, totalExplosionDuration = 14s, and audio):
//   Phase 1 Take-off  0.0 -> 2.0s   contiguous spatial lift-off cascade into climb
//   Phase 2 Flight    2.0 -> 9.5s   collective alignment, ribbon cohesion, pressure
//                                   separation, sky containment, and falcon dives
//   Phase 3 Settle    9.5 -> 12.0s  tightening roosting spiral & deceleration
//   Phase 4 Landing  12.0 -> 14.0s  staggered quintic glide home (exact rest at 14s)

const FLOCK_GX = 28;
const FLOCK_GY = 18;
const FLOCK_GZ = 16;
const FLOCK_GCELLS = FLOCK_GX * FLOCK_GY * FLOCK_GZ;

const FLOCK_MIN_X = -48.0, FLOCK_MAX_X = 48.0;
const FLOCK_MIN_Y = -28.0, FLOCK_MAX_Y = 28.0;
const FLOCK_MIN_Z = -24.0, FLOCK_MAX_Z = 24.0;
const FLOCK_INV_DX = (FLOCK_GX - 1) / (FLOCK_MAX_X - FLOCK_MIN_X);
const FLOCK_INV_DY = (FLOCK_GY - 1) / (FLOCK_MAX_Y - FLOCK_MIN_Y);
const FLOCK_INV_DZ = (FLOCK_GZ - 1) / (FLOCK_MAX_Z - FLOCK_MIN_Z);

export function createMurmurationState() {
    return {
        capacity: 0,
        count: 0,
        initializedToken: -1,
        pos: null,
        freePos: null,
        vel: null,
        launchDelay: null,
        landDelay: null,
        speedScale: null,
        cohortBias: null,
        simElapsed: 0,
        centroidX: 0,
        centroidY: 2.0,
        centroidZ: 0,
        strike1Fired: false,
        strike2Fired: false,
        // Pre-allocated 3D spatial grid buffers (ping-ponged for separable smoothing)
        gMassA: new Float32Array(FLOCK_GCELLS),
        gVxA: new Float32Array(FLOCK_GCELLS),
        gVyA: new Float32Array(FLOCK_GCELLS),
        gVzA: new Float32Array(FLOCK_GCELLS),
        gMassB: new Float32Array(FLOCK_GCELLS),
        gVxB: new Float32Array(FLOCK_GCELLS),
        gVyB: new Float32Array(FLOCK_GCELLS),
        gVzB: new Float32Array(FLOCK_GCELLS),
        predatorStrike: { active: false, x: 0, y: 0, z: 0 }
    };
}

export function resetMurmurationState(flock, posHome, explosionOrigin, count, cfg, motionToken) {
    if (!flock || !posHome || count <= 0) return;

    if (flock.capacity < count) {
        flock.pos = new Float32Array(count * 3);
        flock.freePos = new Float32Array(count * 3);
        flock.vel = new Float32Array(count * 3);
        flock.launchDelay = new Float32Array(count);
        flock.landDelay = new Float32Array(count);
        flock.speedScale = new Float32Array(count);
        flock.cohortBias = new Float32Array(count);
        flock.capacity = count;
    }
    flock.count = count;
    flock.initializedToken = motionToken;
    flock.simElapsed = 0;
    flock.strike1Fired = false;
    flock.strike2Fired = false;
    flock.predatorStrike.active = false;

    const c = cfg || {};
    const launchDir = (c.flockLaunchDir != null) ? c.flockLaunchDir : 1.0;
    const origin = explosionOrigin || posHome;

    // Seed each bird at its exact visible origin with spatially contiguous
    // take-off delays (adjacent pixels lift off together as cohorts).
    let cx = 0, cy = 0, cz = 0;
    for (let i = 0; i < count; i++) {
        const ix = i * 3, iy = ix + 1, iz = ix + 2;
        const ox = origin[ix], oy = origin[iy], oz = origin[iz];
        const hx = posHome[ix], hy = posHome[iy];
        flock.pos[ix] = ox;
        flock.pos[iy] = oy;
        flock.pos[iz] = oz;
        flock.freePos[ix] = ox;
        flock.freePos[iy] = oy;
        flock.freePos[iz] = oz;
        flock.vel[ix] = 0;
        flock.vel[iy] = 0;
        flock.vel[iz] = 0;

        cx += ox; cy += oy; cz += oz;

        // Deterministic organic hash per slot without Math.random() inside loops
        const h1 = ((i * 0.61803398875) % 1 + 1) % 1;
        const h2 = ((i * 0.75487766625) % 1 + 1) % 1;
        const sweepCoord = (launchDir > 0) ? (hx + 42.0) : (42.0 - hx);
        const normSweep = Math.max(0.0, Math.min(1.0, sweepCoord / 84.0));
        const vertWave = 0.08 * Math.sin(hy * 0.25 + hx * 0.08);
        flock.launchDelay[i] = Math.max(0.0, Math.min(1.35, normSweep * 0.95 + vertWave + h1 * 0.22));
        flock.landDelay[i] = (1.0 - normSweep) * 0.35 + h2 * 0.25;
        flock.speedScale[i] = 0.90 + h1 * 0.22;
        flock.cohortBias[i] = Math.sin(hx * 0.14 + hy * 0.18);
    }

    const invN = 1.0 / count;
    flock.centroidX = cx * invN;
    flock.centroidY = cy * invN;
    flock.centroidZ = cz * invN;
}

function smoothGridAxis(srcM, srcX, srcY, srcZ, dstM, dstX, dstY, dstZ, axis) {
    const strideY = FLOCK_GX;
    const strideZ = FLOCK_GX * FLOCK_GY;
    for (let z = 0; z < FLOCK_GZ; z++) {
        const zPrev = (z > 0) ? -strideZ : 0;
        const zNext = (z < FLOCK_GZ - 1) ? strideZ : 0;
        const zBase = z * strideZ;
        for (let y = 0; y < FLOCK_GY; y++) {
            const yPrev = (y > 0) ? -strideY : 0;
            const yNext = (y < FLOCK_GY - 1) ? strideY : 0;
            const yBase = zBase + y * strideY;
            for (let x = 0; x < FLOCK_GX; x++) {
                const idx = yBase + x;
                let prev = idx, next = idx;
                if (axis === 0) {
                    if (x > 0) prev = idx - 1;
                    if (x < FLOCK_GX - 1) next = idx + 1;
                } else if (axis === 1) {
                    prev = idx + yPrev;
                    next = idx + yNext;
                } else {
                    prev = idx + zPrev;
                    next = idx + zNext;
                }
                dstM[idx] = 0.25 * srcM[prev] + 0.50 * srcM[idx] + 0.25 * srcM[next];
                dstX[idx] = 0.25 * srcX[prev] + 0.50 * srcX[idx] + 0.25 * srcX[next];
                dstY[idx] = 0.25 * srcY[prev] + 0.50 * srcY[idx] + 0.25 * srcY[next];
                dstZ[idx] = 0.25 * srcZ[prev] + 0.50 * srcZ[idx] + 0.25 * srcZ[next];
            }
        }
    }
}

function stepFlockSubstep(flock, posHome, subDt, elapsed, cfg) {
    const count = flock.count;
    const pos = flock.pos;
    const freePos = flock.freePos;
    const vel = flock.vel;
    const launchDelay = flock.launchDelay;
    const landDelay = flock.landDelay;
    const speedScale = flock.speedScale;
    const cohortBias = flock.cohortBias;

    const c = cfg || {};
    const launchDir = (c.flockLaunchDir != null) ? c.flockLaunchDir : 1.0;
    const swirlDir = (c.flockSwirlDir != null) ? c.flockSwirlDir : 1.0;
    const strike1T = (c.flockStrike1T != null) ? c.flockStrike1T : 3.8;
    const strike2T = (c.flockStrike2T != null) ? c.flockStrike2T : 7.2;
    const dive1Angle = (c.flockDive1Angle != null) ? c.flockDive1Angle : 0.45;
    const dive2Angle = (c.flockDive2Angle != null) ? c.flockDive2Angle : -0.65;
    const cruiseBase = (c.flockCruiseSpeed != null) ? c.flockCruiseSpeed : 18.5;

    const gMassA = flock.gMassA, gVxA = flock.gVxA, gVyA = flock.gVyA, gVzA = flock.gVzA;
    const gMassB = flock.gMassB, gVxB = flock.gVxB, gVyB = flock.gVyB, gVzB = flock.gVzB;

    gMassA.fill(0); gVxA.fill(0); gVyA.fill(0); gVzA.fill(0);

    const strideY = FLOCK_GX;
    const strideZ = FLOCK_GX * FLOCK_GY;

    // 1. Deposit airborne birds into the 3D Eulerian spatial grid and compute live centroid
    let sumX = 0, sumY = 0, sumZ = 0, airCount = 0;
    for (let i = 0; i < count; i++) {
        if (elapsed <= launchDelay[i]) continue;
        const ix = i * 3, iy = ix + 1, iz = ix + 2;
        const px = pos[ix], py = pos[iy], pz = pos[iz];
        sumX += px; sumY += py; sumZ += pz;
        airCount++;

        let gx = Math.floor((px - FLOCK_MIN_X) * FLOCK_INV_DX);
        let gy = Math.floor((py - FLOCK_MIN_Y) * FLOCK_INV_DY);
        let gz = Math.floor((pz - FLOCK_MIN_Z) * FLOCK_INV_DZ);
        if (gx < 0) gx = 0; else if (gx >= FLOCK_GX) gx = FLOCK_GX - 1;
        if (gy < 0) gy = 0; else if (gy >= FLOCK_GY) gy = FLOCK_GY - 1;
        if (gz < 0) gz = 0; else if (gz >= FLOCK_GZ) gz = FLOCK_GZ - 1;

        const cell = gz * strideZ + gy * strideY + gx;
        gMassA[cell] += 1.0;
        gVxA[cell] += vel[ix];
        gVyA[cell] += vel[iy];
        gVzA[cell] += vel[iz];
    }

    if (airCount > 0) {
        const invAir = 1.0 / airCount;
        flock.centroidX = sumX * invAir;
        flock.centroidY = sumY * invAir;
        flock.centroidZ = sumZ * invAir;
    }

    // 2. Separable 3D smoothing (X -> B, Y -> A, Z -> B): B holds the smooth field
    smoothGridAxis(gMassA, gVxA, gVyA, gVzA, gMassB, gVxB, gVyB, gVzB, 0);
    smoothGridAxis(gMassB, gVxB, gVyB, gVzB, gMassA, gVxA, gVyA, gVzA, 1);
    smoothGridAxis(gMassA, gVxA, gVyA, gVzA, gMassB, gVxB, gVyB, gVzB, 2);

    // Phase envelopes (0-2s Take-off, 2-9.5s Flight, 9.5-12s Settle, 12-14s Landing)
    const settleU = Math.max(0.0, Math.min(1.0, (elapsed - 9.5) / 2.5));
    const settleSmooth = settleU * settleU * (3.0 - 2.0 * settleU);
    const flightWeight = 1.0 - settleSmooth;

    // Slow sky-stage swoop target so the flock weaves across the viewport organically
    const skyTargetX = Math.sin(elapsed * 0.55 * swirlDir) * 14.0;
    const skyTargetY = 3.0 + Math.sin(elapsed * 0.85 + 0.7) * 5.5;
    const skyTargetZ = Math.cos(elapsed * 0.48 * swirlDir) * 8.0;

    // Predator dive state (two fast falcon swoops piercing the live centroid)
    let predActive = false;
    let predX = 0, predY = 0, predZ = 0, predDx = 0, predDy = -1, predDz = 0;
    const diveWindow = 0.65;

    let activeDiveU = -1;
    let activeDiveAng = 0;
    if (elapsed >= strike1T - 0.15 && elapsed <= strike1T + diveWindow) {
        activeDiveU = (elapsed - (strike1T - 0.15)) / (diveWindow + 0.15);
        activeDiveAng = dive1Angle;
        if (!flock.strike1Fired && elapsed >= strike1T) {
            flock.strike1Fired = true;
            flock.predatorStrike.active = true;
            flock.predatorStrike.x = flock.centroidX;
            flock.predatorStrike.y = flock.centroidY;
            flock.predatorStrike.z = flock.centroidZ;
        }
    } else if (elapsed >= strike2T - 0.15 && elapsed <= strike2T + diveWindow) {
        activeDiveU = (elapsed - (strike2T - 0.15)) / (diveWindow + 0.15);
        activeDiveAng = dive2Angle;
        if (!flock.strike2Fired && elapsed >= strike2T) {
            flock.strike2Fired = true;
        }
    }

    if (activeDiveU >= 0 && settleU < 0.3) {
        predActive = true;
        const ca = Math.cos(activeDiveAng), sa = Math.sin(activeDiveAng);
        predDx = sa * 0.75;
        predDy = -0.82;
        predDz = ca * 0.45;
        const dl = Math.hypot(predDx, predDy, predDz) || 1.0;
        predDx /= dl; predDy /= dl; predDz /= dl;

        const travel = (activeDiveU - 0.45) * 44.0;
        predX = flock.centroidX + predDx * travel;
        predY = flock.centroidY + predDy * travel;
        predZ = flock.centroidZ + predDz * travel;
    }

    // Target mean density scale (prevents collapse regardless of N=15k vs N=30k)
    const rhoMax = Math.max(2.5, count / 1600.0);
    const invMinSpeedBase = 1.0;
    const alignGain = 7.2 * (1.0 - 0.45 * settleSmooth);
    const cohesionGain = 4.6;
    const sepGain = 11.5;

    // 3. Integrate each bird under collective Boids forces
    for (let i = 0; i < count; i++) {
        const ix = i * 3, iy = ix + 1, iz = ix + 2;
        const dtLift = elapsed - launchDelay[i];
        if (dtLift <= 0.0) {
            continue;
        }

        let px = freePos[ix], py = freePos[iy], pz = freePos[iz];
        let vx = vel[ix], vy = vel[iy], vz = vel[iz];

        // Smooth take-off impulse over the first 0.35s after a bird lifts off
        if (dtLift < 0.35 && vx === 0 && vy === 0 && vz === 0) {
            vx = launchDir * (6.0 + 3.0 * cohortBias[i]);
            vy = 9.0 + 2.5 * speedScale[i];
            vz = 3.5 * cohortBias[i];
        }

        // Grid lookup for local velocity & density gradients
        let gx = Math.floor((px - FLOCK_MIN_X) * FLOCK_INV_DX);
        let gy = Math.floor((py - FLOCK_MIN_Y) * FLOCK_INV_DY);
        let gz = Math.floor((pz - FLOCK_MIN_Z) * FLOCK_INV_DZ);
        if (gx < 1) gx = 1; else if (gx > FLOCK_GX - 2) gx = FLOCK_GX - 2;
        if (gy < 1) gy = 1; else if (gy > FLOCK_GY - 2) gy = FLOCK_GY - 2;
        if (gz < 1) gz = 1; else if (gz > FLOCK_GZ - 2) gz = FLOCK_GZ - 2;

        const cell = gz * strideZ + gy * strideY + gx;
        const localMass = gMassB[cell];

        let ax = 0, ay = 0, az = 0;

        if (localMass > 0.01) {
            // (a) Alignment with local neighborhood heading
            const invM = 1.0 / localMass;
            const lvX = gVxB[cell] * invM;
            const lvY = gVyB[cell] * invM;
            const lvZ = gVzB[cell] * invM;
            ax += (lvX - vx) * alignGain;
            ay += (lvY - vy) * alignGain;
            az += (lvZ - vz) * alignGain;

            // Density gradient (+grad attracts into filaments; -grad prevents collapse)
            const gradX = gMassB[cell + 1] - gMassB[cell - 1];
            const gradY = gMassB[cell + strideY] - gMassB[cell - strideY];
            const gradZ = gMassB[cell + strideZ] - gMassB[cell - strideZ];

            // (b) Separation pressure where local bird density exceeds rhoMax
            if (localMass > rhoMax) {
                const over = Math.min(3.0, (localMass - rhoMax) / rhoMax);
                ax -= gradX * (sepGain * over / (localMass + 1.0));
                ay -= gradY * (sepGain * over / (localMass + 1.0));
                az -= gradZ * (sepGain * over / (localMass + 1.0));
            } else {
                // (c) Cohesion: gentle pull up local density gradient + broader 2-cell pull
                const gx2m = Math.max(0, gx - 2), gx2p = Math.min(FLOCK_GX - 1, gx + 2);
                const gy2m = Math.max(0, gy - 2), gy2p = Math.min(FLOCK_GY - 1, gy + 2);
                const gz2m = Math.max(0, gz - 2), gz2p = Math.min(FLOCK_GZ - 1, gz + 2);
                const bGradX = gMassB[gz * strideZ + gy * strideY + gx2p] - gMassB[gz * strideZ + gy * strideY + gx2m];
                const bGradY = gMassB[gz * strideZ + gy2p * strideY + gx] - gMassB[gz * strideZ + gy2m * strideY + gx];
                const bGradZ = gMassB[gz2p * strideZ + gy * strideY + gx] - gMassB[gz2m * strideZ + gy * strideY + gx];
                const cScale = cohesionGain / (localMass + 1.5);
                ax += (gradX * 0.5 + bGradX) * cScale;
                ay += (gradY * 0.5 + bGradY) * cScale;
                az += (gradZ * 0.5 + bGradZ) * cScale;
            }
        }

        // (d) Macro sky-stage weave & flock cohesion anchor (keeps flock framed)
        if (flightWeight > 0.01) {
            const toSkyX = skyTargetX - px;
            const toSkyY = skyTargetY - py;
            const toSkyZ = skyTargetZ - pz;
            ax += toSkyX * (0.42 * flightWeight);
            ay += toSkyY * (0.55 * flightWeight);
            az += toSkyZ * (0.48 * flightWeight);

            // Gentle swirling thermal lift (creates classic ribbon banking loops)
            const relX = px - flock.centroidX;
            const relZ = pz - flock.centroidZ;
            ax += (-relZ * swirlDir * 0.45 + cohortBias[i] * 1.4) * flightWeight;
            az += (relX * swirlDir * 0.45) * flightWeight;
        }

        // Soft ellipsoidal sky boundary turn-back (prevents clipping off-screen)
        const bxNorm = px / 38.0;
        const byNorm = (py - 1.5) / 20.0;
        const bzNorm = pz / 18.0;
        const bDistSq = bxNorm * bxNorm + byNorm * byNorm + bzNorm * bzNorm;
        if (bDistSq > 0.72) {
            const push = (bDistSq - 0.72) * 18.0;
            ax -= bxNorm * push;
            ay -= byNorm * push;
            az -= bzNorm * push;
        }

        // (e) Predator dive evasion ("flash expansion" & fountain split)
        let panicBoost = 0.0;
        if (predActive) {
            const rx = px - predX, ry = py - predY, rz = pz - predZ;
            const distSq = rx * rx + ry * ry + rz * rz;
            const evadeRadius = 11.5;
            if (distSq < evadeRadius * evadeRadius && distSq > 1e-4) {
                const dist = Math.sqrt(distSq);
                const falloff = 1.0 - dist / evadeRadius;
                // Orthogonalize evasion vector against predator dive path -> crisp split
                const dot = rx * predDx + ry * predDy + rz * predDz;
                let ex = rx - predDx * dot;
                let ey = ry - predDy * dot;
                let ez = rz - predDz * dot;
                const eLen = Math.sqrt(ex * ex + ey * ey + ez * ez);
                if (eLen > 1e-4) {
                    ex /= eLen; ey /= eLen; ez /= eLen;
                } else {
                    ex = (i % 2 === 0 ? 1 : -1); ey = 0.4; ez = 0.3;
                }
                const evadeForce = 95.0 * falloff * falloff;
                ax += ex * evadeForce;
                ay += ey * evadeForce;
                az += ez * evadeForce;
                panicBoost = falloff * 8.0;
            }
        }

        // (f) Phase 3 Roosting Settle (9.5 -> 12.0s): tightening spiral above home
        if (settleSmooth > 0.001) {
            const rx = px, ry = py - 2.0, rz = pz;
            ax += (-rx * 3.0 - rz * swirlDir * 1.8) * settleSmooth;
            ay += (-ry * 3.0) * settleSmooth;
            az += (-rz * 3.0 + rx * swirlDir * 1.8) * settleSmooth;
        }

        // Limit acceleration so birds bank smoothly rather than snapping
        const aMag = Math.sqrt(ax * ax + ay * ay + az * az);
        const maxAccel = 48.0 + panicBoost * 6.0;
        if (aMag > maxAccel) {
            const sc = maxAccel / aMag;
            ax *= sc; ay *= sc; az *= sc;
        }

        vx += ax * subDt;
        vy += ay * subDt;
        vz += az * subDt;

        // Maintain aerodynamic airspeed band (ramps down cleanly during settle)
        const targetCruise = (cruiseBase * speedScale[i] + panicBoost) * (1.0 - 0.58 * settleSmooth);
        const minSpd = Math.max(2.5, targetCruise * 0.72 * invMinSpeedBase);
        const maxSpd = Math.max(4.0, targetCruise * 1.28);
        const spd = Math.sqrt(vx * vx + vy * vy + vz * vz);
        if (spd > 1e-4) {
            let clampedSpd = spd;
            if (spd < minSpd) clampedSpd = spd + (minSpd - spd) * Math.min(1.0, subDt * 6.0);
            else if (spd > maxSpd) clampedSpd = spd + (maxSpd - spd) * Math.min(1.0, subDt * 8.0);
            const ratio = clampedSpd / spd;
            vx *= ratio; vy *= ratio; vz *= ratio;
        }

        px += vx * subDt;
        py += vy * subDt;
        pz += vz * subDt;

        // Smooth lift-in over first 0.25s from explosionOrigin
        if (dtLift < 0.25) {
            const liftT = dtLift / 0.25;
            const lSmooth = liftT * liftT * (3.0 - 2.0 * liftT);
            px = freePos[ix] + (px - freePos[ix]) * lSmooth;
            py = freePos[iy] + (py - freePos[iy]) * lSmooth;
            pz = freePos[iz] + (pz - freePos[iz]) * lSmooth;
        }

        // Persist continuous free-flight coordinate before applying Phase 4 glide blend
        freePos[ix] = px;
        freePos[iy] = py;
        freePos[iz] = pz;

        // Phase 4: Precision Perch Landing (12.0 -> 14.0s) — non-compounding C1 quintic blend
        if (elapsed >= 12.0) {
            const hx = posHome[ix], hy = posHome[iy], hz = posHome[iz];
            const tau4 = elapsed - 12.0;
            const st = landDelay[i];
            const q = Math.max(0.0, Math.min(1.0, (tau4 - st) / (2.0 - st)));
            const e4 = q * q * q * (q * (q * 6.0 - 15.0) + 10.0);
            const glideDamp = Math.max(0.0, 1.0 - 2.6 * subDt);
            vx *= glideDamp; vy *= glideDamp; vz *= glideDamp;
            px = px + (hx - px) * e4;
            py = py + (hy - py) * e4;
            pz = pz + (hz - pz) * e4;
        }

        pos[ix] = px;
        pos[iy] = py;
        pos[iz] = pz;
        vel[ix] = vx;
        vel[iy] = vy;
        vel[iz] = vz;
    }
}

export function stepMurmurationFlock(flock, posHome, dt, elapsed, cfg, outPos) {
    if (!flock || !flock.pos || !posHome || flock.count <= 0) return;

    flock.predatorStrike.active = false;

    // Advance substeps up to wall-clock elapsed (capped to keep CPU bounded)
    const stepDt = Math.max(0.0, Math.min(dt > 0 ? dt : 1 / 60, 0.05));
    const subCount = stepDt > 0.025 ? 2 : 1;
    const subDt = stepDt / subCount;
    const baseElapsed = Math.max(0.0, elapsed - stepDt);

    for (let s = 0; s < subCount; s++) {
        const subElapsed = Math.min(elapsed, baseElapsed + subDt * (s + 1));
        stepFlockSubstep(flock, posHome, subDt, subElapsed, cfg);
    }
    flock.simElapsed = elapsed;

    if (outPos && outPos.length >= flock.count * 3) {
        outPos.set(flock.pos.subarray(0, flock.count * 3));
    }
}

// ---------------------------------------------
// Hover Ripples — Shared Interactive Wave Kernel
// ---------------------------------------------
// Expanding ring wavefronts emitted by pointer gestures ("rock throw" hover).
// State is a flat Float32Array of RIPPLE_COUNT quadruples (x, y, age, amp) in
// sculpture-local space. Ages advance on the main thread each frame, so the
// worker and CPU fallback stay clock-free: they read the same array verbatim.

export const RIPPLE_COUNT = 8;
export const RIPPLE_MAX_RADIUS = 40.0; // hard reach cap (u)
export const RIPPLE_HEIGHT = 2.2;      // peak radial push at amp = 1 (u)
export const RIPPLE_Z_LIFT = 0.9;      // depth lift at amp = 1 (u)

// Intensity-driven wavefront profile: the bigger the splash, the faster it
// spreads, the more distant it reaches, and the longer it stays visible.
// Pebble (amp 0.8): 11 u/s, ~17.6u reach, fades near origin.
// Boulder (amp 4.0): 19 u/s, 40u full sweep, still bright at the far edge.
// All engines (worker, CPU fallback, GLSL glow) derive from this single
// pure function so no extra state travels with the slots.
export function rippleProfile(amp) {
    const speed = 9.0 + 2.5 * amp;             // expansion speed (u/s)
    const maxRadius = Math.min(RIPPLE_MAX_RADIUS, 12.0 + 7.0 * amp);
    return {
        speed,
        maxRadius,
        lifetime: maxRadius / speed,           // ring dies exactly at its reach
        decay: 2.2 - 0.3 * amp,                // bigger splashes stay visible en route
        width: 2.0 + 0.75 * amp                // ring half-width (u)
    };
}

export function createRippleState() {
    return new Float32Array(RIPPLE_COUNT * 4);
}

// Write a ripple into slot idx; age starts at 0. Amp <= 0 marks the slot empty.
export function emitRipple(ripples, idx, x, y, amp) {
    const o = idx * 4;
    ripples[o] = x;
    ripples[o + 1] = y;
    ripples[o + 2] = 0;
    ripples[o + 3] = amp;
}

// Advance wavefront ages; expired slots are zeroed (amp = 0 = inactive).
export function ageRipples(ripples, dt) {
    for (let o = 0; o < ripples.length; o += 4) {
        if (ripples[o + 3] <= 0) continue;
        ripples[o + 2] += dt;
        const profile = rippleProfile(ripples[o + 3]);
        const radius = ripples[o + 2] * profile.speed;
        if (ripples[o + 2] > profile.lifetime || radius > profile.maxRadius) {
            ripples[o + 3] = 0;
        }
    }
}

// True when at least one wavefront is still traveling.
export function hasActiveRipples(ripples) {
    for (let o = 3; o < ripples.length; o += 4) {
        if (ripples[o] > 0) return true;
    }
    return false;
}

// Pack active ripple wavefronts once per frame into a flat stride-5 Float32Array
// [x, y, ringR, invWidth, ampExp] so particle loops incur zero object allocations
// and compute Math.exp() once per active slot rather than once per particle.
export function packActiveRipples(ripples, outPacked) {
    let count = 0;
    for (let o = 0; o < ripples.length; o += 4) {
        const amp = ripples[o + 3];
        if (amp <= 0) continue;
        const age = ripples[o + 2];
        const speed = 9.0 + 2.5 * amp;
        const decay = 2.2 - 0.3 * amp;
        const width = 2.0 + 0.75 * amp;
        const p = count * 5;
        outPacked[p] = ripples[o];
        outPacked[p + 1] = ripples[o + 1];
        outPacked[p + 2] = age * speed;
        outPacked[p + 3] = 1.0 / width;
        outPacked[p + 4] = Math.exp(-decay * age) * amp;
        count++;
    }
    return count;
}

export function rippleOffsetPacked(px, py, pz, packed, packedCount, out) {
    let dx = 0, dy = 0, dz = 0;
    for (let r = 0; r < packedCount; r++) {
        const p = r * 5;
        const vx = px - packed[p];
        const vy = py - packed[p + 1];
        const dist = Math.sqrt(vx * vx + vy * vy);
        if (dist < 0.0001) continue;
        const s = 1.0 - Math.abs(dist - packed[p + 2]) * packed[p + 3];
        if (s <= 0) continue;
        const bump = Math.sin(Math.PI * s) * packed[p + 4];
        const radial = bump * RIPPLE_HEIGHT / dist;
        dx += vx * radial;
        dy += vy * radial;
        dz += bump * RIPPLE_Z_LIFT;
    }
    out.x = dx; out.y = dy; out.z = dz;
    return out;
}

// Summed target displacement of all active wavefronts at a point (zero-alloc).
export function rippleOffset(px, py, pz, ripples, out) {
    let dx = 0, dy = 0, dz = 0;
    for (let o = 0; o < ripples.length; o += 4) {
        const amp = ripples[o + 3];
        if (amp <= 0) continue;
        const age = ripples[o + 2];
        const speed = 9.0 + 2.5 * amp;
        const decay = 2.2 - 0.3 * amp;
        const width = 2.0 + 0.75 * amp;
        const vx = px - ripples[o];
        const vy = py - ripples[o + 1];
        const dist = Math.sqrt(vx * vx + vy * vy);
        if (dist < 0.0001) continue;
        const ringR = age * speed;
        const s = 1 - Math.abs(dist - ringR) / width;
        if (s <= 0) continue;
        const bump = Math.sin(Math.PI * s) * Math.exp(-decay * age) * amp;
        const radial = bump * RIPPLE_HEIGHT / dist;
        dx += vx * radial;
        dy += vy * radial;
        dz += bump * RIPPLE_Z_LIFT;
    }
    out.x = dx; out.y = dy; out.z = dz;
    return out;
}
