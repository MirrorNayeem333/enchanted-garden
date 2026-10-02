/**
 * Procedural Audio Synthesizer for Blooming Flowers
 * Uses native Web Audio API - 100% offline, zero external audio assets required.
 */
class BloomAudio {
    constructor() {
        this.ctx = null;
        this.isEnabled = false;
        // Pentatonic scale frequencies in Hz for soothing, harmonious chime sounds
        this.chimeScale = [
            261.63, // C4
            293.66, // D4
            329.63, // E4
            392.00, // G4
            440.00, // A4
            523.25, // C5
            587.33, // D5
            659.25, // E5
            783.99, // G5
            880.00, // A5
            1046.50 // C6
        ];
        this.reverbNode = null;
        this.masterGain = null;
    }

    init() {
        if (this.ctx) return;
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioContext();

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.4, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);

        // Create algorithmic reverberation for dreamlike garden atmosphere
        this.setupSimpleReverb();
    }

    setupSimpleReverb() {
        if (!this.ctx) return;
        const length = this.ctx.sampleRate * 2.0; // 2 sec decay
        const impulse = this.ctx.createBuffer(2, length, this.ctx.sampleRate);
        for (let channel = 0; channel < 2; channel++) {
            const data = impulse.getChannelData(channel);
            for (let i = 0; i < length; i++) {
                data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.5);
            }
        }
        this.reverbNode = this.ctx.createConvolver();
        this.reverbNode.buffer = impulse;

        const wetGain = this.ctx.createGain();
        wetGain.gain.value = 0.35;
        this.reverbNode.connect(wetGain);
        wetGain.connect(this.masterGain);
    }

    toggle() {
        if (!this.ctx) {
            this.init();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        this.isEnabled = !this.isEnabled;
        return this.isEnabled;
    }

    /**
     * Play a delicate celestial harp/kalimba chime when a flower blooms
     * @param {number} pitchIndex - Index to pick note or pitch variation
     * @param {string} flowerType - Variety of flower for acoustic color
     */
    playBloomChime(pitchIndex = null, flowerType = 'sakura') {
        if (!this.isEnabled || !this.ctx) return;

        try {
            if (this.ctx.state === 'suspended') {
                this.ctx.resume();
            }

            const now = this.ctx.currentTime;
            const index = pitchIndex !== null 
                ? Math.abs(pitchIndex) % this.chimeScale.length 
                : Math.floor(Math.random() * this.chimeScale.length);

            const baseFreq = this.chimeScale[index];

            // Primary tone oscillator (Sine / Triangle)
            const osc1 = this.ctx.createOscillator();
            const gain1 = this.ctx.createGain();

            // Harmonic overtone for shimmering bell texture
            const osc2 = this.ctx.createOscillator();
            const gain2 = this.ctx.createGain();

            if (flowerType === 'rose') {
                osc1.type = 'sine';
                osc2.type = 'triangle';
                osc2.frequency.setValueAtTime(baseFreq * 2.0, now);
            } else if (flowerType === 'sunflower') {
                osc1.type = 'triangle';
                osc2.type = 'sine';
                osc2.frequency.setValueAtTime(baseFreq * 1.5, now);
            } else if (flowerType === 'lotus') {
                osc1.type = 'sine';
                osc2.type = 'sine';
                osc2.frequency.setValueAtTime(baseFreq * 2.5, now);
            } else {
                osc1.type = 'sine';
                osc2.type = 'sine';
                osc2.frequency.setValueAtTime(baseFreq * 3.0, now);
            }

            osc1.frequency.setValueAtTime(baseFreq, now);

            // Volume envelopes (plucked acoustic envelope)
            gain1.gain.setValueAtTime(0.001, now);
            gain1.gain.exponentialRampToValueAtTime(0.3, now + 0.03);
            gain1.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

            gain2.gain.setValueAtTime(0.001, now);
            gain2.gain.exponentialRampToValueAtTime(0.12, now + 0.02);
            gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);

            // Connect routing
            osc1.connect(gain1);
            osc2.connect(gain2);

            gain1.connect(this.masterGain);
            gain2.connect(this.masterGain);

            if (this.reverbNode) {
                gain1.connect(this.reverbNode);
                gain2.connect(this.reverbNode);
            }

            osc1.start(now);
            osc2.start(now);
            osc1.stop(now + 1.9);
            osc2.stop(now + 1.0);
        } catch (e) {
            console.warn('Audio playback error:', e);
        }
    }

    /**
     * Gentle soft whoosh / leaf sprout sound
     */
    playSproutRustle() {
        if (!this.isEnabled || !this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(140, now);
            osc.frequency.exponentialRampToValueAtTime(320, now + 0.25);

            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.06, now + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

            osc.connect(gain);
            gain.connect(this.masterGain);

            osc.start(now);
            osc.stop(now + 0.36);
        } catch (e) {}
    }
}

window.bloomAudio = new BloomAudio();
