/**
 * High-Performance Botanical Procedural Flower Engine
 * Highly optimized for 60fps continuous rendering without memory leaks or GPU freezes.
 * Includes: Tulips, 'Stargazer' Lily, Dahlia, Velvet Roses, Butterfly Ginger Lily,
 * The Sacred Lotus, Plumeria, The Orchid, Bleeding Heart, Bird of Paradise, Sunflower, Sakura.
 */

const FLOWER_PALETTES = {
    tulip: {
        name: 'Dutch Tulip',
        petals: ['#ff3b30', '#ff2d55', '#ff9500', '#ffcc00', '#ffd166'],
        core: '#1c1917',
        stamens: '#ffd700',
        stem: '#2d6a4f',
        leaf: '#40916c'
    },
    stargazer: {
        name: "'Stargazer' Lily",
        petals: ['#ffffff', '#ffccd5', '#d90429', '#a01a58', '#590d22'],
        core: '#d8f3dc',
        throat: '#b7e4c7',
        stamens: '#800f2f',
        anther: '#7f290d',
        freckles: '#590d22',
        stem: '#1b4332',
        leaf: '#2d6a4f'
    },
    dahlia: {
        name: 'Royal Dahlia',
        petals: ['#7209b7', '#b5179e', '#f72585', '#ff4d6d', '#ff758f', '#ffd166'],
        core: '#ffb703',
        stamens: '#fb8500',
        stem: '#2d5a3f',
        leaf: '#407a52'
    },
    rose: {
        name: 'Velvet Enchanted Rose',
        petals: ['#800020', '#b31b37', '#e62e5c', '#ff5376', '#ffa0b5'],
        core: '#ffd700',
        stamens: '#ffe066',
        stem: '#2d4a22',
        leaf: '#3f6832'
    },
    ginger_lily: {
        name: 'Butterfly Ginger Lily',
        petals: ['#ffffff', '#f8fafc', '#f1f5f9', '#e2e8f0'],
        throat: '#d9f99d',
        core: '#a3e635',
        stamens: '#f0fdf4',
        anther: '#fef08a',
        stem: '#166534',
        leaf: '#15803d'
    },
    lotus: {
        name: 'The Sacred Lotus',
        petals: ['#ffffff', '#fdf2f8', '#f472b6', '#db2777', '#9d174d'],
        core: '#fef08a',
        pod: '#ca8a04',
        carpel: '#854d0e',
        stamens: '#facc15',
        stem: '#2a5a3a',
        leaf: '#407a52'
    },
    plumeria: {
        name: 'Plumeria (Frangipani)',
        petals: ['#ffffff', '#fffbeb', '#fef08a', '#facc15', '#f59e0b', '#ea580c'],
        core: '#f59e0b',
        eye: '#ea580c',
        stem: '#3f6212',
        leaf: '#4d7c0f'
    },
    orchid: {
        name: 'The Orchid (Phalaenopsis)',
        petals: ['#ffffff', '#fdf2f8', '#fae8ff', '#f0abfc', '#c026d3', '#701a75'],
        lip: '#a21caf',
        crest: '#facc15',
        column: '#ffffff',
        stem: '#1f2937',
        leaf: '#15803d'
    },
    bleeding_heart: {
        name: 'Bleeding Heart (Lamprocapnos)',
        petals: ['#ff4d6d', '#ff758f', '#ff8fa3', '#c9184a'],
        droplet: '#ffffff',
        stamenDrop: '#7209b7',
        stem: '#9f1239',
        leaf: '#15803d'
    },
    bird_of_paradise: {
        name: 'Bird of Paradise (Strelitzia)',
        spathe: '#15803d',
        spatheEdge: '#7e22ce',
        sepals: ['#ff6b35', '#f77f00', '#fcbf49'],
        petals: ['#1d4ed8', '#2563eb', '#60a5fa'],
        stem: '#166534',
        leaf: '#14532d'
    },
    sunflower: {
        name: 'Golden Sunflower',
        petals: ['#ff9900', '#ffb703', '#fdc500', '#ffd60a'],
        core: '#3a2010',
        coreOuter: '#e69500',
        stamens: '#ffd166',
        stem: '#386641',
        leaf: '#4f772d'
    },
    sakura: {
        name: 'Sakura (Cherry Blossom)',
        petals: ['#fff0f5', '#ffb7c5', '#ff8da1', '#ff6b8b'],
        core: '#f9d71c',
        stamens: '#ff3366',
        stem: '#3e633d',
        leaf: '#5f8a5a'
    }
};

const FLOWER_SPECIES_LIST = [
    'tulip',
    'stargazer',
    'dahlia',
    'rose',
    'ginger_lily',
    'lotus',
    'plumeria',
    'orchid',
    'bleeding_heart',
    'bird_of_paradise',
    'sunflower',
    'sakura'
];

// Balanced deck generator ensuring each of the 12 species appears in equal proportion
class BalancedSpeciesSelector {
    constructor(speciesList) {
        this.speciesList = [...speciesList];
        this.pool = [];
    }

    next() {
        if (this.pool.length === 0) {
            this.pool = [...this.speciesList];
            for (let i = this.pool.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [this.pool[i], this.pool[j]] = [this.pool[j], this.pool[i]];
            }
        }
        return this.pool.pop();
    }
}

const gardenSpeciesSelector = new BalancedSpeciesSelector(FLOWER_SPECIES_LIST);

// Lightweight Drifting Petal
class DriftingPetal {
    constructor(w, h) {
        this.w = w;
        this.h = h;
        this.reset(true);
    }

    reset(initial = false) {
        this.x = Math.random() * this.w;
        this.y = initial ? Math.random() * this.h : -20;
        this.size = 8 + Math.random() * 10;
        this.speedY = 0.7 + Math.random() * 1.2;
        this.speedX = (Math.random() - 0.5) * 0.8;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 0.025;
        this.swingSpeed = 0.015 + Math.random() * 0.02;
        this.swingOffset = Math.random() * Math.PI * 2;
        this.opacity = 0.45 + Math.random() * 0.45;
        this.color = ['#ffb7c5', '#fbcfe8', '#ffd1dc', '#fed7aa', '#f472b6', '#ffffff'][Math.floor(Math.random() * 6)];
    }

    update(time, wind) {
        this.y += this.speedY;
        this.x += this.speedX + wind * 0.6 + Math.sin(time * this.swingSpeed + this.swingOffset) * 0.5;
        this.rotation += this.rotSpeed;

        if (this.y > this.h + 30 || this.x > this.w + 30 || this.x < -30) {
            this.reset(false);
        }
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.scale(Math.cos(this.rotation * 0.8), 1);
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;

        ctx.beginPath();
        ctx.moveTo(0, -this.size);
        ctx.bezierCurveTo(this.size * 0.7, -this.size * 0.5, this.size * 0.7, this.size * 0.5, 0, this.size);
        ctx.bezierCurveTo(-this.size * 0.7, this.size * 0.5, -this.size * 0.7, -this.size * 0.5, 0, -this.size);
        ctx.fill();
        ctx.restore();
    }
}

// Lightweight Pollen Sparkle
class PollenParticle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.0 + Math.random() * 2.8;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed - 0.8;
        this.radius = 1.4 + Math.random() * 2.0;
        this.color = color || '#ffd700';
        this.alpha = 1.0;
        this.decay = 0.016 + Math.random() * 0.018;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vx *= 0.97;
        this.vy *= 0.97;
        this.vy += 0.025;
        this.alpha -= this.decay;
        return this.alpha > 0;
    }

    draw(ctx) {
        if (this.alpha <= 0) return;
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

// Fast Firefly
class Firefly {
    constructor(w, h) {
        this.w = w;
        this.h = h;
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = 1.5 + Math.random() * 1.5;
        this.phase = Math.random() * Math.PI * 2;
        this.color = Math.random() > 0.5 ? 'rgba(255, 230, 140, ' : 'rgba(210, 255, 170, ';
    }

    update(w, h) {
        this.x += this.vx;
        this.y += this.vy;
        this.phase += 0.03;

        if (this.x < 10) this.vx += 0.02;
        if (this.x > w - 10) this.vx -= 0.02;
        if (this.y < 10) this.vy += 0.02;
        if (this.y > h - 10) this.vy -= 0.02;

        this.vx = Math.max(-0.6, Math.min(0.6, this.vx + (Math.random() - 0.5) * 0.04));
        this.vy = Math.max(-0.6, Math.min(0.6, this.vy + (Math.random() - 0.5) * 0.04));
    }

    draw(ctx) {
        const glow = (Math.sin(this.phase) + 1) * 0.5;
        if (glow < 0.08) return;

        ctx.save();
        ctx.fillStyle = this.color + (glow * 0.9) + ')';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = this.color + (glow * 0.25) + ')';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius * 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

// Procedural Botanical Flower
class Flower {
    constructor({ startX, startY, targetX, targetY, species = null, scale = 1.0 }) {
        this.startX = startX;
        this.startY = startY;
        this.targetX = targetX;
        this.targetY = targetY;

        this.speciesKey = species || gardenSpeciesSelector.next();
        this.palette = FLOWER_PALETTES[this.speciesKey] || FLOWER_PALETTES.rose;
        const mobileMult = (window.innerWidth && window.innerWidth < 600) ? 0.86 : 1.0;
        this.scale = scale * (0.85 + Math.random() * 0.35) * mobileMult;

        // Lifecycle
        this.stemProgress = 0;
        this.bloomProgress = 0;
        this.fullyBloomed = false;
        this.bloomTriggeredSound = false;

        this.opacity = 1.0;
        this.isFading = false;
        this.isDead = false;

        this.stemGrowthSpeed = 0.022 + Math.random() * 0.012;
        this.bloomSpeed = 0.015 + Math.random() * 0.01;

        // Stem curvature
        const midY = (this.startY + this.targetY) * 0.5;
        const midX = (this.startX + this.targetX) * 0.5 + (Math.random() - 0.5) * 50;
        this.controlPoint = { x: midX, y: midY };

        // Leaves configuration
        this.leaves = [
            { t: 0.36, side: Math.random() > 0.5 ? 1 : -1, length: 28 * this.scale, sizeMult: 0 },
            { t: 0.68, side: Math.random() > 0.5 ? -1 : 1, length: 24 * this.scale, sizeMult: 0 }
        ];

        this.initPetalConfig();

        // Wind sway
        this.swayPhase = Math.random() * Math.PI * 2;
        this.swayFreq = 0.02 + Math.random() * 0.01;
        this.currentSwayOffset = 0;
    }

    initPetalConfig() {
        this.layers = [];

        if (this.speciesKey === 'tulip') {
            this.layers.push({ count: 3, radius: 52 * this.scale, width: 34 * this.scale, angleOffset: 0, colorIdx: 0, isTulipOuter: true });
            this.layers.push({ count: 3, radius: 46 * this.scale, width: 30 * this.scale, angleOffset: Math.PI / 3, colorIdx: 1, isTulipInner: true });
            this.coreRadius = 10 * this.scale;
        } else if (this.speciesKey === 'stargazer') {
            this.layers.push({ count: 3, radius: 68 * this.scale, width: 32 * this.scale, angleOffset: 0, colorIdx: 2, isStargazer: true });
            this.layers.push({ count: 3, radius: 64 * this.scale, width: 28 * this.scale, angleOffset: Math.PI / 3, colorIdx: 3, isStargazer: true });
            this.coreRadius = 14 * this.scale;
        } else if (this.speciesKey === 'dahlia') {
            this.layers.push({ count: 16, radius: 58 * this.scale, width: 15 * this.scale, angleOffset: 0, colorIdx: 0, isDahlia: true });
            this.layers.push({ count: 14, radius: 48 * this.scale, width: 14 * this.scale, angleOffset: 0.18, colorIdx: 1, isDahlia: true });
            this.layers.push({ count: 12, radius: 38 * this.scale, width: 12 * this.scale, angleOffset: 0.36, colorIdx: 2, isDahlia: true });
            this.layers.push({ count: 10, radius: 28 * this.scale, width: 11 * this.scale, angleOffset: 0.54, colorIdx: 3, isDahlia: true });
            this.coreRadius = 12 * this.scale;
        } else if (this.speciesKey === 'ginger_lily') {
            this.layers.push({ count: 2, radius: 54 * this.scale, width: 44 * this.scale, angleOffset: Math.PI * 0.1, colorIdx: 0, isButterflyWing: true });
            this.layers.push({ count: 1, radius: 48 * this.scale, width: 42 * this.scale, angleOffset: Math.PI * 0.5, colorIdx: 1, isLabellum: true });
            this.layers.push({ count: 2, radius: 36 * this.scale, width: 16 * this.scale, angleOffset: -Math.PI * 0.35, colorIdx: 2, slender: true });
            this.coreRadius = 8 * this.scale;
        } else if (this.speciesKey === 'lotus') {
            // The Sacred Lotus: 3 layered tiers of pointed pink-tipped petals
            this.layers.push({ count: 8, radius: 62 * this.scale, width: 26 * this.scale, angleOffset: 0, colorIdx: 3, isLotus: true });
            this.layers.push({ count: 8, radius: 50 * this.scale, width: 22 * this.scale, angleOffset: Math.PI / 8, colorIdx: 2, isLotus: true });
            this.layers.push({ count: 6, radius: 38 * this.scale, width: 18 * this.scale, angleOffset: Math.PI / 6, colorIdx: 1, isLotus: true });
            this.coreRadius = 16 * this.scale;
        } else if (this.speciesKey === 'plumeria') {
            // Plumeria (Frangipani): 5 pinwheel overlapping petals
            this.layers.push({ count: 5, radius: 52 * this.scale, width: 35 * this.scale, angleOffset: 0, colorIdx: 0, isPlumeria: true });
            this.coreRadius = 14 * this.scale;
        } else if (this.speciesKey === 'orchid') {
            // Moth Orchid: Bilateral architecture
            this.isOrchid = true;
            this.coreRadius = 10 * this.scale;
        } else if (this.speciesKey === 'bleeding_heart') {
            // Bleeding Heart: Dangling puffy heart locket
            this.isBleedingHeart = true;
            this.coreRadius = 8 * this.scale;
        } else if (this.speciesKey === 'bird_of_paradise') {
            // Bird of Paradise: Crane flower with spathe beak + orange crest
            this.isBirdOfParadise = true;
            this.coreRadius = 12 * this.scale;
        } else if (this.speciesKey === 'rose') {
            const counts = [4, 5, 6];
            const radii = [24, 38, 52];
            counts.forEach((cnt, idx) => {
                this.layers.push({
                    count: cnt,
                    radius: radii[idx] * this.scale,
                    width: (radii[idx] * 0.85) * this.scale,
                    angleOffset: idx * 0.65,
                    colorIdx: Math.min(idx, this.palette.petals.length - 1)
                });
            });
            this.coreRadius = 9 * this.scale;
        } else if (this.speciesKey === 'sunflower') {
            this.layers.push({ count: 18, radius: 60 * this.scale, width: 14 * this.scale, angleOffset: 0, colorIdx: 0, slender: true });
            this.layers.push({ count: 16, radius: 50 * this.scale, width: 13 * this.scale, angleOffset: 0.17, colorIdx: 1, slender: true });
            this.coreRadius = 22 * this.scale;
        } else if (this.speciesKey === 'sakura') {
            this.layers.push({ count: 5, radius: 46 * this.scale, width: 30 * this.scale, angleOffset: 0, colorIdx: 1, hasNotch: true });
            this.layers.push({ count: 5, radius: 36 * this.scale, width: 24 * this.scale, angleOffset: Math.PI / 5, colorIdx: 2, hasNotch: true });
            this.coreRadius = 11 * this.scale;
        }
    }

    getStemPoint(t) {
        const u = 1 - t;
        const x = u * u * this.startX + 2 * u * t * this.controlPoint.x + t * t * this.targetX;
        const y = u * u * this.startY + 2 * u * t * this.controlPoint.y + t * t * this.targetY;
        return { x, y };
    }

    getStemTangent(t) {
        const u = 1 - t;
        const dx = 2 * u * (this.controlPoint.x - this.startX) + 2 * t * (this.targetX - this.controlPoint.x);
        const dy = 2 * u * (this.controlPoint.y - this.startY) + 2 * t * (this.targetY - this.controlPoint.y);
        return Math.atan2(dy, dx);
    }

    startFadeOut() {
        this.isFading = true;
    }

    update(time, windStrength, onBloomCallback, particleEmitter) {
        if (this.isFading) {
            this.opacity -= 0.015;
            if (this.opacity <= 0) {
                this.opacity = 0;
                this.isDead = true;
                return;
            }
        }

        if (this.stemProgress < 1) {
            this.stemProgress = Math.min(1, this.stemProgress + this.stemGrowthSpeed);
            this.leaves.forEach(leaf => {
                if (this.stemProgress >= leaf.t) {
                    leaf.sizeMult = Math.min(1, leaf.sizeMult + 0.04);
                }
            });
        } else if (this.bloomProgress < 1) {
            this.bloomProgress = Math.min(1, this.bloomProgress + this.bloomSpeed);

            if (this.bloomProgress > 0.15 && !this.bloomTriggeredSound) {
                this.bloomTriggeredSound = true;
                if (onBloomCallback) onBloomCallback(this);
                if (particleEmitter && particleEmitter.length < 30) {
                    for (let i = 0; i < 10; i++) {
                        particleEmitter.push(new PollenParticle(
                            this.targetX + (Math.random() - 0.5) * 12,
                            this.targetY + (Math.random() - 0.5) * 12,
                            this.palette.core || '#ffd700'
                        ));
                    }
                }
            }

            if (this.bloomProgress >= 1) {
                this.fullyBloomed = true;
            }
        }

        const swayAmount = 6 * this.scale * (1 + windStrength);
        this.currentSwayOffset = Math.sin(time * this.swayFreq + this.swayPhase) * swayAmount;
    }

    draw(ctx) {
        if (this.opacity <= 0) return;

        ctx.save();
        if (this.opacity < 1.0) {
            ctx.globalAlpha = this.opacity;
        }

        const headX = this.targetX + (this.stemProgress >= 1 ? this.currentSwayOffset : 0);
        const headY = this.targetY;

        // Stem
        if (this.stemProgress > 0.02) {
            ctx.strokeStyle = this.palette.stem;
            ctx.lineWidth = Math.max(2.2, 4.0 * this.scale);
            ctx.lineCap = 'round';

            ctx.beginPath();
            ctx.moveTo(this.startX, this.startY);

            if (this.stemProgress >= 0.99) {
                ctx.quadraticCurveTo(
                    this.controlPoint.x + this.currentSwayOffset * 0.5,
                    this.controlPoint.y,
                    headX,
                    headY
                );
            } else {
                const cur = this.getStemPoint(this.stemProgress);
                ctx.quadraticCurveTo(
                    this.controlPoint.x * this.stemProgress + this.startX * (1 - this.stemProgress),
                    this.controlPoint.y * this.stemProgress + this.startY * (1 - this.stemProgress),
                    cur.x,
                    cur.y
                );
            }
            ctx.stroke();

            // Leaves
            this.leaves.forEach(leaf => {
                if (leaf.sizeMult > 0.05 && this.stemProgress >= leaf.t) {
                    const leafAnchor = this.getStemPoint(leaf.t);
                    const swayFrac = leaf.t * leaf.t;
                    const lx = leafAnchor.x + this.currentSwayOffset * swayFrac;
                    const ly = leafAnchor.y;
                    const stemAngle = this.getStemTangent(leaf.t);
                    const leafAngle = stemAngle + (leaf.side * Math.PI * 0.42);

                    ctx.save();
                    ctx.translate(lx, ly);
                    ctx.rotate(leafAngle);
                    ctx.scale(leaf.sizeMult, leaf.sizeMult);
                    ctx.fillStyle = this.palette.leaf;

                    ctx.beginPath();
                    ctx.moveTo(0, 0);

                    if (this.speciesKey === 'tulip') {
                        ctx.quadraticCurveTo(leaf.length * 0.4, -leaf.length * 0.22, leaf.length * 1.3, -leaf.length * 0.1);
                        ctx.quadraticCurveTo(leaf.length * 0.5, leaf.length * 0.18, 0, 0);
                    } else if (this.speciesKey === 'lotus') {
                        // Wide round lotus pad leaf
                        ctx.ellipse(leaf.length * 0.6, 0, leaf.length * 0.6, leaf.length * 0.4, 0, 0, Math.PI * 2);
                    } else {
                        ctx.quadraticCurveTo(leaf.length * 0.5, -leaf.length * 0.35, leaf.length, 0);
                        ctx.quadraticCurveTo(leaf.length * 0.5, leaf.length * 0.35, 0, 0);
                    }
                    ctx.fill();
                    ctx.restore();
                }
            });
        }

        // Flower Head
        if (this.stemProgress >= 0.95) {
            ctx.save();
            ctx.translate(headX, headY);

            const bloomScale = this.easeOutBack(this.bloomProgress);

            if (this.bloomProgress < 0.22) {
                // Bud
                const budSize = 8 * this.scale * (1 + this.bloomProgress * 1.5);
                ctx.fillStyle = this.palette.leaf;
                ctx.beginPath();
                ctx.ellipse(0, 0, budSize * 0.7, budSize, 0, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = (this.palette.petals && this.palette.petals[0]) || '#ff758f';
                ctx.beginPath();
                ctx.ellipse(0, -budSize * 0.35, budSize * 0.35, budSize * 0.5, 0, 0, Math.PI * 2);
                ctx.fill();
            } else {
                this.drawBloomingFlower(ctx, bloomScale);
            }

            ctx.restore();
        }

        ctx.restore();
    }

    easeOutBack(x) {
        const c1 = 1.6;
        const c3 = c1 + 1;
        return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
    }

    drawBloomingFlower(ctx, bloomEase) {
        const pList = this.palette.petals;

        // Custom Architectural Flower Renderers:
        if (this.isOrchid) {
            this.drawOrchid(ctx, bloomEase);
            return;
        }

        if (this.isBleedingHeart) {
            this.drawBleedingHeart(ctx, bloomEase);
            return;
        }

        if (this.isBirdOfParadise) {
            this.drawBirdOfParadise(ctx, bloomEase);
            return;
        }

        // Layered Petal Renderers
        for (let l = this.layers.length - 1; l >= 0; l--) {
            const layer = this.layers[l];
            const currentRadius = layer.radius * bloomEase;
            const currentWidth = layer.width * bloomEase;
            const petalColor = pList[layer.colorIdx % pList.length];

            for (let i = 0; i < layer.count; i++) {
                const angle = layer.angleOffset + (i * (Math.PI * 2 / layer.count));
                ctx.save();
                ctx.rotate(angle);

                if (layer.isPlumeria) {
                    // Plumeria pinwheel paddle shape
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.bezierCurveTo(-currentWidth * 0.35, -currentRadius * 0.3, -currentWidth * 0.85, -currentRadius * 0.7, -currentWidth * 0.3, -currentRadius);
                    ctx.bezierCurveTo(currentWidth * 0.35, -currentRadius * 1.05, currentWidth * 0.75, -currentRadius * 0.6, 0, 0);
                    ctx.fillStyle = '#ffffff';
                    ctx.fill();

                    // Yellow inner pinwheel sunburst
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.bezierCurveTo(-currentWidth * 0.25, -currentRadius * 0.15, -currentWidth * 0.45, -currentRadius * 0.35, 0, -currentRadius * 0.45);
                    ctx.bezierCurveTo(currentWidth * 0.35, -currentRadius * 0.35, currentWidth * 0.25, -currentRadius * 0.15, 0, 0);
                    ctx.fillStyle = '#facc15';
                    ctx.fill();

                } else if (layer.isLotus) {
                    // The Sacred Lotus: Gradient pink tipped pointed petal
                    ctx.fillStyle = petalColor;
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.quadraticCurveTo(-currentWidth * 0.55, -currentRadius * 0.5, 0, -currentRadius);
                    ctx.quadraticCurveTo(currentWidth * 0.55, -currentRadius * 0.5, 0, 0);
                    ctx.fill();

                    // Soft ivory heart base
                    ctx.fillStyle = '#ffffff';
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.quadraticCurveTo(-currentWidth * 0.35, -currentRadius * 0.3, 0, -currentRadius * 0.6);
                    ctx.quadraticCurveTo(currentWidth * 0.35, -currentRadius * 0.3, 0, 0);
                    ctx.fill();

                } else if (layer.isTulipOuter || layer.isTulipInner) {
                    ctx.fillStyle = petalColor;
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.bezierCurveTo(-currentWidth * 0.75, -currentRadius * 0.35, -currentWidth * 0.65, -currentRadius * 0.95, 0, -currentRadius);
                    ctx.bezierCurveTo(currentWidth * 0.65, -currentRadius * 0.95, currentWidth * 0.75, -currentRadius * 0.35, 0, 0);
                    ctx.fill();

                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
                    ctx.lineWidth = 1.2;
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.lineTo(0, -currentRadius * 0.85);
                    ctx.stroke();

                } else if (layer.isStargazer) {
                    ctx.fillStyle = '#ffffff';
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.quadraticCurveTo(-currentWidth * 0.62, -currentRadius * 0.45, 0, -currentRadius);
                    ctx.quadraticCurveTo(currentWidth * 0.62, -currentRadius * 0.45, 0, 0);
                    ctx.fill();

                    ctx.fillStyle = petalColor;
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.quadraticCurveTo(-currentWidth * 0.45, -currentRadius * 0.42, 0, -currentRadius * 0.92);
                    ctx.quadraticCurveTo(currentWidth * 0.45, -currentRadius * 0.42, 0, 0);
                    ctx.fill();

                    ctx.fillStyle = this.palette.freckles;
                    const dots = [
                        { dx: -currentWidth * 0.15, dy: -currentRadius * 0.28 },
                        { dx: currentWidth * 0.14, dy: -currentRadius * 0.35 },
                        { dx: -currentWidth * 0.12, dy: -currentRadius * 0.45 },
                        { dx: currentWidth * 0.10, dy: -currentRadius * 0.52 },
                        { dx: 0, dy: -currentRadius * 0.38 }
                    ];
                    ctx.beginPath();
                    for (let d = 0; d < dots.length; d++) {
                        ctx.moveTo(dots[d].dx + 1.2, dots[d].dy);
                        ctx.arc(dots[d].dx, dots[d].dy, 1.2 * this.scale, 0, Math.PI * 2);
                    }
                    ctx.fill();

                } else if (layer.isDahlia) {
                    ctx.fillStyle = petalColor;
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.bezierCurveTo(-currentWidth * 0.8, -currentRadius * 0.4, -currentWidth * 0.4, -currentRadius, 0, -currentRadius);
                    ctx.bezierCurveTo(currentWidth * 0.4, -currentRadius, currentWidth * 0.8, -currentRadius * 0.4, 0, 0);
                    ctx.fill();

                } else if (layer.isButterflyWing) {
                    ctx.fillStyle = petalColor;
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.bezierCurveTo(-currentWidth * 0.95, -currentRadius * 0.35, -currentWidth * 0.85, -currentRadius * 0.85, 0, -currentRadius);
                    ctx.bezierCurveTo(currentWidth * 0.55, -currentRadius * 0.85, currentWidth * 0.75, -currentRadius * 0.35, 0, 0);
                    ctx.fill();

                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
                    ctx.lineWidth = 1.0;
                    ctx.stroke();

                } else if (layer.isLabellum) {
                    ctx.fillStyle = petalColor;
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.bezierCurveTo(-currentWidth * 0.7, -currentRadius * 0.5, -currentWidth * 0.4, -currentRadius, 0, -currentRadius * 0.88);
                    ctx.bezierCurveTo(currentWidth * 0.4, -currentRadius, currentWidth * 0.7, -currentRadius * 0.5, 0, 0);
                    ctx.fill();

                } else {
                    ctx.fillStyle = petalColor;
                    ctx.beginPath();
                    ctx.moveTo(0, 0);

                    if (layer.hasNotch) {
                        ctx.bezierCurveTo(-currentWidth * 0.6, -currentRadius * 0.4, -currentWidth * 0.8, -currentRadius * 0.85, -currentWidth * 0.25, -currentRadius);
                        ctx.lineTo(0, -currentRadius * 0.82);
                        ctx.lineTo(currentWidth * 0.25, -currentRadius);
                        ctx.bezierCurveTo(currentWidth * 0.8, -currentRadius * 0.85, currentWidth * 0.6, -currentRadius * 0.4, 0, 0);
                    } else if (layer.pointed || layer.slender) {
                        ctx.quadraticCurveTo(-currentWidth * 0.55, -currentRadius * 0.5, 0, -currentRadius);
                        ctx.quadraticCurveTo(currentWidth * 0.55, -currentRadius * 0.5, 0, 0);
                    } else {
                        ctx.bezierCurveTo(-currentWidth * 0.8, -currentRadius * 0.5, -currentWidth * 0.7, -currentRadius, 0, -currentRadius);
                        ctx.bezierCurveTo(currentWidth * 0.7, -currentRadius, currentWidth * 0.8, -currentRadius * 0.5, 0, 0);
                    }
                    ctx.fill();
                }

                ctx.restore();
            }
        }

        this.drawFlowerCenter(ctx, bloomEase);
    }

    // Specific Architecture: The Orchid (Phalaenopsis)
    drawOrchid(ctx, bloomEase) {
        const s = this.scale * bloomEase;
        ctx.save();

        // 1. Top Dorsal Sepal
        ctx.fillStyle = '#fdf4ff';
        ctx.beginPath();
        ctx.ellipse(0, -38 * s, 18 * s, 26 * s, 0, 0, Math.PI * 2);
        ctx.fill();

        // 2. Lower Lateral Sepals (angled downwards)
        ctx.beginPath();
        ctx.ellipse(-26 * s, 20 * s, 16 * s, 26 * s, -Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(26 * s, 20 * s, 16 * s, 26 * s, Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();

        // 3. Two Broad Moth Wings (Lateral Petals)
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(-38 * s, -10 * s, 30 * s, 24 * s, -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(38 * s, -10 * s, 30 * s, 24 * s, 0.15, 0, Math.PI * 2);
        ctx.fill();

        // Soft magenta blush on petals
        ctx.fillStyle = 'rgba(232, 121, 249, 0.4)';
        ctx.beginPath();
        ctx.ellipse(-32 * s, -8 * s, 20 * s, 16 * s, -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(32 * s, -8 * s, 20 * s, 16 * s, 0.15, 0, Math.PI * 2);
        ctx.fill();

        // 4. Orchid Labellum (Complex Lower Lip)
        ctx.fillStyle = '#c026d3';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-18 * s, 8 * s, -22 * s, 26 * s, -10 * s, 34 * s);
        ctx.bezierCurveTo(0, 40 * s, 0, 42 * s, 0, 42 * s);
        ctx.bezierCurveTo(0, 42 * s, 0, 40 * s, 10 * s, 34 * s);
        ctx.bezierCurveTo(22 * s, 26 * s, 18 * s, 8 * s, 0, 0);
        ctx.fill();

        // Antennae cirri tips of labellum
        ctx.strokeStyle = '#a21caf';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-6 * s, 38 * s);
        ctx.quadraticCurveTo(-14 * s, 46 * s, -18 * s, 44 * s);
        ctx.moveTo(6 * s, 38 * s);
        ctx.quadraticCurveTo(14 * s, 46 * s, 18 * s, 44 * s);
        ctx.stroke();

        // Golden Crest Callus
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.ellipse(0, 12 * s, 7 * s, 6 * s, 0, 0, Math.PI * 2);
        ctx.fill();

        // Central White Column (Gynostemium)
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(0, 0, 6 * s, 9 * s, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    // Specific Architecture: Bleeding Heart (Lamprocapnos spectabilis)
    drawBleedingHeart(ctx, bloomEase) {
        const s = this.scale * bloomEase;
        ctx.save();

        // Puffy Rose-Pink Outer Heart
        ctx.fillStyle = '#ff4d6d';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        // Left puffy lobe
        ctx.bezierCurveTo(-26 * s, -22 * s, -38 * s, 6 * s, -12 * s, 28 * s);
        // Left flared tip
        ctx.quadraticCurveTo(-18 * s, 38 * s, -15 * s, 42 * s);
        // Curve back to center split
        ctx.quadraticCurveTo(-6 * s, 32 * s, 0, 26 * s);
        // Right split
        ctx.quadraticCurveTo(6 * s, 32 * s, 15 * s, 42 * s);
        // Right flared tip
        ctx.quadraticCurveTo(18 * s, 38 * s, 12 * s, 28 * s);
        // Right puffy lobe
        ctx.bezierCurveTo(38 * s, 6 * s, 26 * s, -22 * s, 0, 0);
        ctx.fill();

        // Soft pink highlight on heart lobes
        ctx.fillStyle = 'rgba(255, 182, 193, 0.45)';
        ctx.beginPath();
        ctx.ellipse(-15 * s, 6 * s, 12 * s, 16 * s, -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(15 * s, 6 * s, 12 * s, 16 * s, 0.3, 0, Math.PI * 2);
        ctx.fill();

        // Pure White Hanging Droplet ("Drop of Blood / Nectar")
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(0, 24 * s);
        ctx.bezierCurveTo(-8 * s, 34 * s, -9 * s, 48 * s, 0, 56 * s);
        ctx.bezierCurveTo(9 * s, 48 * s, 8 * s, 34 * s, 0, 24 * s);
        ctx.fill();

        // Violet-magenta stamen protrusion
        ctx.fillStyle = '#7209b7';
        ctx.beginPath();
        ctx.ellipse(0, 58 * s, 2.5 * s, 5 * s, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    // Specific Architecture: Bird of Paradise (Strelitzia reginae)
    drawBirdOfParadise(ctx, bloomEase) {
        const s = this.scale * bloomEase;
        ctx.save();

        // 1. Boat-shaped horizontal spathe ("Crane Beak")
        ctx.fillStyle = '#166534';
        ctx.beginPath();
        ctx.moveTo(-10 * s, 8 * s);
        ctx.quadraticCurveTo(35 * s, 14 * s, 80 * s, 4 * s); // pointed tip
        ctx.quadraticCurveTo(30 * s, 4 * s, -10 * s, 0);
        ctx.closePath();
        ctx.fill();

        // Spathe purple-red keel edge
        ctx.strokeStyle = '#7e22ce';
        ctx.lineWidth = 2.5 * s;
        ctx.beginPath();
        ctx.moveTo(-10 * s, 8 * s);
        ctx.quadraticCurveTo(35 * s, 14 * s, 80 * s, 4 * s);
        ctx.stroke();

        // 2. Three Fiery-Orange Crest Sepals rising up like feathers
        const sepalAngles = [-0.95, -0.65, -0.35];
        const sepalLengths = [70 * s, 62 * s, 54 * s];
        for (let i = 0; i < 3; i++) {
            ctx.save();
            ctx.translate(5 * s + i * 8 * s, 2 * s);
            ctx.rotate(sepalAngles[i]);
            ctx.fillStyle = this.palette.sepals[i % 3];

            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.quadraticCurveTo(-6 * s, -sepalLengths[i] * 0.5, 0, -sepalLengths[i]);
            ctx.quadraticCurveTo(6 * s, -sepalLengths[i] * 0.5, 0, 0);
            ctx.fill();
            ctx.restore();
        }

        // 3. Two Electric-Blue Arrow Petals projecting forward
        ctx.save();
        ctx.translate(14 * s, 1 * s);
        ctx.rotate(-0.1);
        ctx.fillStyle = '#2563eb';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(52 * s, -3 * s);
        ctx.lineTo(40 * s, 3 * s);
        ctx.lineTo(0, 0);
        ctx.fill();

        // Bright blue highlight arrow
        ctx.fillStyle = '#60a5fa';
        ctx.beginPath();
        ctx.moveTo(8 * s, -1 * s);
        ctx.lineTo(44 * s, -3 * s);
        ctx.lineTo(34 * s, 1 * s);
        ctx.fill();
        ctx.restore();

        ctx.restore();
    }

    drawFlowerCenter(ctx, bloomEase) {
        const cRadius = this.coreRadius * bloomEase;

        if (this.speciesKey === 'lotus') {
            // The Sacred Lotus: Golden receptacle seed pod with carpel pores + stamens
            ctx.fillStyle = this.palette.pod;
            ctx.beginPath();
            ctx.arc(0, 0, cRadius * 0.8, 0, Math.PI * 2);
            ctx.fill();

            // Carpel pores
            ctx.fillStyle = this.palette.carpel;
            ctx.beginPath();
            for (let i = 0; i < 7; i++) {
                const a = i * (Math.PI * 2 / 7);
                const r = cRadius * 0.45;
                ctx.moveTo(Math.cos(a) * r + 1.6, Math.sin(a) * r);
                ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 1.6 * this.scale, 0, Math.PI * 2);
            }
            ctx.fill();

            // Dense ring of golden stamens
            ctx.strokeStyle = this.palette.stamens;
            ctx.lineWidth = 1.2;
            for (let i = 0; i < 18; i++) {
                const a = i * (Math.PI * 2 / 18);
                ctx.beginPath();
                ctx.moveTo(Math.cos(a) * (cRadius * 0.8), Math.sin(a) * (cRadius * 0.8));
                ctx.lineTo(Math.cos(a) * (cRadius * 1.2), Math.sin(a) * (cRadius * 1.2));
                ctx.stroke();
            }

        } else if (this.speciesKey === 'plumeria') {
            // Plumeria Center: Golden orange spiral center
            ctx.fillStyle = this.palette.eye;
            ctx.beginPath();
            ctx.arc(0, 0, cRadius * 0.35, 0, Math.PI * 2);
            ctx.fill();

        } else if (this.speciesKey === 'tulip') {
            ctx.fillStyle = this.palette.stamens;
            ctx.beginPath();
            ctx.arc(0, 0, cRadius * 0.8, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = this.palette.core;
            ctx.beginPath();
            for (let i = 0; i < 3; i++) {
                const ang = i * (Math.PI * 2 / 3);
                ctx.arc(Math.cos(ang) * (cRadius * 0.45), Math.sin(ang) * (cRadius * 0.45), cRadius * 0.35, 0, Math.PI * 2);
            }
            ctx.fill();

        } else if (this.speciesKey === 'stargazer') {
            ctx.fillStyle = this.palette.throat;
            ctx.beginPath();
            ctx.arc(0, 0, cRadius * 0.9, 0, Math.PI * 2);
            ctx.fill();

            const stamenCount = 6;
            ctx.lineWidth = 1.4;
            ctx.strokeStyle = this.palette.stamens;

            for (let i = 0; i < stamenCount; i++) {
                const sAngle = (i * Math.PI * 2) / stamenCount;
                const reach = cRadius * 2.6;
                const sx = Math.cos(sAngle) * reach;
                const sy = Math.sin(sAngle) * reach;

                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.quadraticCurveTo(sx * 0.4 + 4, sy * 0.4 - 4, sx, sy);
                ctx.stroke();

                ctx.save();
                ctx.translate(sx, sy);
                ctx.rotate(sAngle + Math.PI / 2);
                ctx.fillStyle = this.palette.anther;
                ctx.fillRect(-5 * this.scale, -1.8 * this.scale, 10 * this.scale, 3.6 * this.scale);
                ctx.restore();
            }

            ctx.fillStyle = '#40916c';
            ctx.beginPath();
            ctx.arc(0, 0, 3.5 * this.scale, 0, Math.PI * 2);
            ctx.fill();

        } else if (this.speciesKey === 'ginger_lily') {
            ctx.fillStyle = this.palette.core;
            ctx.beginPath();
            ctx.arc(0, 0, cRadius * 1.2, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = this.palette.stamens;
            ctx.lineWidth = 2.0;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.quadraticCurveTo(15 * this.scale, -25 * this.scale, 28 * this.scale, -38 * this.scale);
            ctx.stroke();

            ctx.fillStyle = this.palette.anther;
            ctx.beginPath();
            ctx.ellipse(28 * this.scale, -38 * this.scale, 4 * this.scale, 2 * this.scale, 0.4, 0, Math.PI * 2);
            ctx.fill();

        } else if (this.speciesKey === 'dahlia') {
            ctx.fillStyle = this.palette.core;
            ctx.beginPath();
            ctx.arc(0, 0, cRadius * 0.85, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = this.palette.stamens;
            for (let i = 0; i < 8; i++) {
                const ang = i * (Math.PI / 4);
                ctx.beginPath();
                ctx.arc(Math.cos(ang) * (cRadius * 0.4), Math.sin(ang) * (cRadius * 0.4), 1.5, 0, Math.PI * 2);
                ctx.fill();
            }

        } else if (this.speciesKey === 'sunflower') {
            ctx.fillStyle = this.palette.core;
            ctx.beginPath();
            ctx.arc(0, 0, cRadius, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = this.palette.coreOuter;
            const goldenAngle = 2.39996;
            ctx.beginPath();
            for (let i = 0; i < 24; i++) {
                const r = Math.sqrt(i / 24) * (cRadius - 2.5);
                const theta = i * goldenAngle;
                const px = Math.cos(theta) * r;
                const py = Math.sin(theta) * r;
                ctx.moveTo(px + 1.2, py);
                ctx.arc(px, py, 1.2, 0, Math.PI * 2);
            }
            ctx.fill();

        } else {
            // Rose, Sakura
            ctx.fillStyle = this.palette.core;
            ctx.beginPath();
            ctx.arc(0, 0, cRadius * 0.75, 0, Math.PI * 2);
            ctx.fill();

            const stamenCount = 8;
            ctx.strokeStyle = this.palette.stamens;
            ctx.fillStyle = '#fff475';
            ctx.lineWidth = 1.0;

            for (let i = 0; i < stamenCount; i++) {
                const sAngle = (i * Math.PI * 2) / stamenCount;
                const sDist = cRadius * 0.95;
                const sx = Math.cos(sAngle) * sDist;
                const sy = Math.sin(sAngle) * sDist;

                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.lineTo(sx, sy);
                ctx.stroke();

                ctx.beginPath();
                ctx.arc(sx, sy, 1.5 * this.scale, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }
}

// Smoothly interpolatable Atmosphere Presets
const ATMOSPHERE_PRESETS = {
    twilight: {
        metaColor: '#0d0818',
        sky: [
            [13, 8, 24, 1],
            [34, 20, 53, 1],
            [59, 28, 75, 1],
            [27, 15, 39, 1]
        ],
        hills: [
            [30, 16, 48, 0.72],
            [20, 11, 34, 0.92]
        ],
        grass: [
            [36, 20, 56, 0.90],
            [54, 34, 72, 0.85]
        ],
        starOpacity: 0.82,
        fireflyOpacity: 1.0,
        cloudOpacity: 0.0,
        cloudColor: [215, 185, 240, 0.35],
        moonOpacity: 1.0,
        moonY: 0.18,
        moonCrescent: 1.0,
        moonColor: [255, 244, 250, 1],
        moonHalo: [210, 150, 235, 0.28],
        sunOpacity: 0.0,
        sunX: 0.5,
        sunY: 0.98,
        sunR: 0.09,
        sunColor: [255, 229, 180, 1],
        sunHaloInner: [255, 210, 150, 0.55],
        sunHaloOuter: [255, 130, 95, 0.25],
        shimmerColor: [215, 145, 245, 1]
    },
    sunset: {
        metaColor: '#1c1328',
        sky: [
            [28, 19, 40, 1],
            [84, 31, 64, 1],
            [157, 61, 75, 1],
            [227, 119, 91, 1]
        ],
        hills: [
            [82, 27, 56, 0.72],
            [42, 16, 36, 0.92]
        ],
        grass: [
            [52, 20, 42, 0.90],
            [84, 34, 52, 0.84]
        ],
        starOpacity: 0.45,
        fireflyOpacity: 0.85,
        cloudOpacity: 0.75,
        cloudColor: [255, 190, 165, 0.48],
        moonOpacity: 0.0,
        moonY: 0.36,
        moonCrescent: 0.5,
        moonColor: [255, 236, 230, 1],
        moonHalo: [255, 180, 170, 0.22],
        sunOpacity: 1.0,
        sunX: 0.50,
        sunY: 0.72,
        sunR: 0.11,
        sunColor: [255, 229, 180, 1],
        sunHaloInner: [255, 230, 165, 0.65],
        sunHaloOuter: [255, 145, 100, 0.28],
        shimmerColor: [255, 155, 110, 1]
    },
    midnight: {
        metaColor: '#030712',
        sky: [
            [3, 7, 18, 1],
            [11, 19, 43, 1],
            [28, 37, 65, 1],
            [11, 19, 43, 1]
        ],
        hills: [
            [12, 20, 44, 0.80],
            [7, 12, 28, 0.95]
        ],
        grass: [
            [12, 24, 42, 0.92],
            [22, 42, 58, 0.86]
        ],
        starOpacity: 1.0,
        fireflyOpacity: 1.0,
        cloudOpacity: 0.0,
        cloudColor: [130, 155, 205, 0.25],
        moonOpacity: 1.0,
        moonY: 0.16,
        moonCrescent: 0.0,
        moonColor: [241, 245, 255, 1],
        moonHalo: [140, 175, 235, 0.34],
        sunOpacity: 0.0,
        sunX: 0.5,
        sunY: 0.98,
        sunR: 0.07,
        sunColor: [255, 236, 200, 1],
        sunHaloInner: [160, 190, 255, 0.3],
        sunHaloOuter: [100, 130, 210, 0.1],
        shimmerColor: [130, 175, 255, 1]
    },
    sunny: {
        metaColor: '#70b9eb',
        sky: [
            [112, 185, 235, 1],
            [166, 227, 233, 1],
            [216, 243, 220, 1],
            [116, 198, 157, 1]
        ],
        hills: [
            [116, 198, 157, 0.72],
            [64, 145, 108, 0.88]
        ],
        grass: [
            [45, 106, 79, 0.88],
            [64, 145, 108, 0.85]
        ],
        starOpacity: 0.0,
        fireflyOpacity: 0.0,
        cloudOpacity: 1.0,
        cloudColor: [255, 255, 255, 0.78],
        moonOpacity: 0.0,
        moonY: 0.42,
        moonCrescent: 0.0,
        moonColor: [255, 255, 255, 1],
        moonHalo: [255, 255, 255, 0.15],
        sunOpacity: 1.0,
        sunX: 0.78,
        sunY: 0.16,
        sunR: 0.056,
        sunColor: [255, 249, 214, 1],
        sunHaloInner: [255, 248, 200, 0.78],
        sunHaloOuter: [255, 235, 160, 0.28],
        shimmerColor: [255, 248, 195, 1]
    }
};

// Master Optimized Garden Engine
class GardenEngine {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d', { alpha: false });
        this.flowers = [];
        this.driftingPetals = [];
        this.pollenParticles = [];
        this.fireflies = [];

        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.dpr = Math.min(window.devicePixelRatio || 1, 2);

        this.time = 0;
        this.windStrength = 0.5;
        this.autoBloomActive = true;
        this.lastAutoBloomTime = 0;
        this.autoBloomInterval = 2500;
        this.maxFlowers = 36; // Supports lush, full-screen panoramic bouquets
        this.bouquetTimers = [];

        this.theme = 'twilight';

        this.initCanvasSize();
        this.initAtmosphereState();
        this.initSkyDetails();
        this.initAmbientParticles();
        this.startLoop();
    }

    initSkyDetails() {
        // Twinkling starfield
        this.stars = [];
        for (let i = 0; i < 95; i++) {
            this.stars.push({
                rx: Math.random(),
                ry: Math.random() * 0.72,
                size: 0.6 + Math.random() * 1.7,
                twinkleSpeed: 0.015 + Math.random() * 0.03,
                phase: Math.random() * Math.PI * 2,
                alpha: 0.35 + Math.random() * 0.65
            });
        }

        // Soft drifting clouds for sunny & sunset skies
        this.clouds = [];
        for (let i = 0; i < 5; i++) {
            this.clouds.push({
                rx: Math.random(),
                ry: 0.1 + Math.random() * 0.28,
                scale: 0.7 + Math.random() * 0.85,
                speed: 0.00004 + Math.random() * 0.00006,
                opacity: 0.18 + Math.random() * 0.22
            });
        }

        // Occasional shooting star (night themes)
        this.shootingStar = null;
        this.nextShootingStarTime = 4500 + Math.random() * 5000;

        // Swaying foreground grass tufts for grounded meadow depth
        this.grassBlades = [];
        const bladeCount = 64;
        for (let i = 0; i < bladeCount; i++) {
            this.grassBlades.push({
                rx: i / bladeCount + (Math.random() - 0.5) * 0.018,
                height: 22 + Math.random() * 44,
                curve: (Math.random() - 0.5) * 20,
                phase: Math.random() * Math.PI * 2,
                width: 1.5 + Math.random() * 2.2,
                tint: Math.random()
            });
        }
    }

    initCanvasSize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.dpr = Math.min(window.devicePixelRatio || 1, 2);

        this.canvas.width = Math.floor(this.width * this.dpr);
        this.canvas.height = Math.floor(this.height * this.dpr);
        this.canvas.style.width = `${this.width}px`;
        this.canvas.style.height = `${this.height}px`;

        this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    initAmbientParticles() {
        this.driftingPetals = [];
        for (let i = 0; i < 10; i++) {
            this.driftingPetals.push(new DriftingPetal(this.width, this.height));
        }

        this.fireflies = [];
        for (let i = 0; i < 16; i++) {
            this.fireflies.push(new Firefly(this.width, this.height));
        }
    }

    handleResize() {
        this.initCanvasSize();
        this.driftingPetals.forEach(p => { p.w = this.width; p.h = this.height; });
        this.fireflies.forEach(f => { f.w = this.width; f.h = this.height; });
    }

    plantFlower(targetX, targetY, species = null, scale = null) {
        const startY = this.height + 20;
        const startX = targetX + (Math.random() - 0.5) * 80;

        const flower = new Flower({
            startX,
            startY,
            targetX,
            targetY,
            species: species || gardenSpeciesSelector.next(),
            scale: scale || (0.9 + Math.random() * 0.3)
        });

        this.flowers.push(flower);

        if (this.flowers.length > this.maxFlowers) {
            for (let i = 0; i < this.flowers.length - this.maxFlowers; i++) {
                if (!this.flowers[i].isFading) {
                    this.flowers[i].startFadeOut();
                }
            }
        }

        if (window.bloomAudio) {
            window.bloomAudio.playSproutRustle();
        }

        return flower;
    }

    /**
     * Fills the entire screen with a majestic, balanced botanical meadow bouquet.
     * Contains 2 of every single species (24 flowers + 2 accents) across 3 depth tiers.
     */
    plantBouquet() {
        this.clearGarden();

        const isMobile = this.width < 600;
        const totalCount = isMobile ? 18 : 26;
        const bouquetDeck = new BalancedSpeciesSelector(FLOWER_SPECIES_LIST);
        const bouquetList = [];
        for (let i = 0; i < totalCount; i++) {
            bouquetList.push(bouquetDeck.next());
        }

        // Shuffle so species are organically mixed across the landscape
        for (let i = bouquetList.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [bouquetList[i], bouquetList[j]] = [bouquetList[j], bouquetList[i]];
        }

        const w = this.width;
        const h = this.height;

        for (let i = 0; i < totalCount; i++) {
            // Fill full screen width from 4% to 96%
            const colRatio = (i + 0.5) / totalCount;
            const targetX = w * (0.04 + colRatio * 0.92) + (Math.random() - 0.5) * (w / totalCount * 0.75);

            // Three depth tiers: background tall, midground, and foreground lush
            let targetY, scale;
            const tier = i % 3;
            if (tier === 0) {
                // Background tall layer (25% - 38% screen height)
                targetY = h * (0.25 + Math.random() * 0.13);
                scale = 0.85 + Math.random() * 0.14;
            } else if (tier === 1) {
                // Midground meadow layer (40% - 54% screen height)
                targetY = h * (0.40 + Math.random() * 0.14);
                scale = 0.98 + Math.random() * 0.18;
            } else {
                // Foreground lush layer (56% - 72% screen height)
                targetY = h * (0.56 + Math.random() * 0.16);
                scale = 1.10 + Math.random() * 0.22;
            }

            const species = bouquetList[i];

            // Cascading blooming wave spreading outward from center
            const waveDelay = Math.abs(colRatio - 0.5) * 1100 + (Math.random() * 180);

            const timerId = setTimeout(() => {
                this.plantFlower(targetX, targetY, species, scale);
            }, waveDelay);
            this.bouquetTimers.push(timerId);
        }
    }

    clearGarden() {
        this.bouquetTimers.forEach(id => clearTimeout(id));
        this.bouquetTimers = [];
        this.flowers = [];
        this.pollenParticles = [];
    }

    setTheme(themeName) {
        if (!ATMOSPHERE_PRESETS[themeName] || themeName === this.theme) return;
        this.themeFrom = this.getInterpolatedAtmosphere();
        this.theme = themeName;
        this.themeTo = ATMOSPHERE_PRESETS[themeName];
        this.themeTransitionStart = performance.now();
        this.themeTransitionDuration = 2600; // cinematic 2.6s living light shift
        this.themeTransitionProgress = 0;

        // Trigger living shimmer sweep & gentle meadow breeze gust
        this.shimmerProgress = 1.0;
        this.gustProgress = 1.0;

        // Keep browser theme-color meta synced on mobile
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta && this.themeTo.metaColor) {
            meta.setAttribute('content', this.themeTo.metaColor);
        }
    }

    initAtmosphereState() {
        const base = ATMOSPHERE_PRESETS[this.theme] || ATMOSPHERE_PRESETS.twilight;
        this.themeFrom = JSON.parse(JSON.stringify(base));
        this.themeTo = JSON.parse(JSON.stringify(base));
        this.themeTransitionStart = 0;
        this.themeTransitionDuration = 2600;
        this.themeTransitionProgress = 1;
        this.shimmerProgress = 0;
        this.gustProgress = 0;
    }

    getInterpolatedAtmosphere(rawOverride = null) {
        const a = this.themeFrom;
        const b = this.themeTo;
        const raw = rawOverride !== null ? rawOverride : this.themeTransitionProgress;
        // Ease-in-out cubic for silky organic feel
        const t = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;

        const lerp = (x, y) => x + (y - x) * t;
        const lerpRGBA = (c1, c2) => [
            Math.round(lerp(c1[0], c2[0])),
            Math.round(lerp(c1[1], c2[1])),
            Math.round(lerp(c1[2], c2[2])),
            Number(lerp(c1[3], c2[3]).toFixed(3))
        ];

        return {
            sky: a.sky.map((s, i) => lerpRGBA(s, b.sky[i])),
            hills: a.hills.map((h, i) => lerpRGBA(h, b.hills[i])),
            grass: a.grass.map((g, i) => lerpRGBA(g, b.grass[i])),
            starOpacity: lerp(a.starOpacity, b.starOpacity),
            fireflyOpacity: lerp(a.fireflyOpacity, b.fireflyOpacity),
            cloudOpacity: lerp(a.cloudOpacity, b.cloudOpacity),
            cloudColor: lerpRGBA(a.cloudColor, b.cloudColor),
            moonOpacity: lerp(a.moonOpacity, b.moonOpacity),
            moonY: lerp(a.moonY, b.moonY),
            moonCrescent: lerp(a.moonCrescent, b.moonCrescent),
            moonColor: lerpRGBA(a.moonColor, b.moonColor),
            moonHalo: lerpRGBA(a.moonHalo, b.moonHalo),
            sunOpacity: lerp(a.sunOpacity, b.sunOpacity),
            sunX: lerp(a.sunX, b.sunX),
            sunY: lerp(a.sunY, b.sunY),
            sunR: lerp(a.sunR, b.sunR),
            sunColor: lerpRGBA(a.sunColor, b.sunColor),
            sunHaloInner: lerpRGBA(a.sunHaloInner, b.sunHaloInner),
            sunHaloOuter: lerpRGBA(a.sunHaloOuter, b.sunHaloOuter),
            shimmerColor: lerpRGBA(a.shimmerColor, b.shimmerColor)
        };
    }

    /**
     * Local staggered progress for a horizontal position rx (0..1)
     * Creates the iconic frame-by-frame time-slice wave sweeping across the sky!
     */
    getSliceProgress(rx) {
        const raw = this.themeTransitionProgress;
        if (raw >= 1) return 1;
        const spread = 0.58; // how wide the live time-slice fan stretches across the screen
        const p = raw * (1 + spread) - rx * spread;
        return Math.min(1, Math.max(0, p));
    }

    rgbaStr(c, alphaMult = 1) {
        return `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${(c[3] * alphaMult).toFixed(3)})`;
    }

    drawAtmosphericBackground(atm) {
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;

        if (this.themeTransitionProgress < 1) {
            // Frame-by-frame vertical time-slice sky sweep (like a live day-to-night time-slice!)
            const sliceCount = w < 600 ? 18 : 30;
            const sliceW = Math.ceil(w / sliceCount) + 1;
            const waveEnv = Math.sin(this.themeTransitionProgress * Math.PI);

            for (let i = 0; i < sliceCount; i++) {
                const rx = i / (sliceCount - 1);
                const sliceRaw = this.getSliceProgress(rx);
                const sAtm = this.getInterpolatedAtmosphere(sliceRaw);
                const x = Math.floor(i * (w / sliceCount));

                const sGrad = ctx.createLinearGradient(0, 0, 0, h);
                sGrad.addColorStop(0, this.rgbaStr(sAtm.sky[0]));
                sGrad.addColorStop(0.48, this.rgbaStr(sAtm.sky[1]));
                sGrad.addColorStop(0.82, this.rgbaStr(sAtm.sky[2]));
                sGrad.addColorStop(1, this.rgbaStr(sAtm.sky[3]));
                ctx.fillStyle = sGrad;
                ctx.fillRect(x, 0, sliceW, h);

                // Subtle painterly vertical light divider between slices during the peak of the transition
                if (waveEnv > 0.08 && i > 0) {
                    const edgeAlpha = waveEnv * 0.09 * Math.sin(sliceRaw * Math.PI);
                    if (edgeAlpha > 0.004) {
                        ctx.fillStyle = this.rgbaStr(sAtm.shimmerColor, edgeAlpha);
                        ctx.fillRect(x, 0, 1.5, h);
                    }
                }
            }
        } else {
            // Unified smooth sky gradient once settled
            const grad = ctx.createLinearGradient(0, 0, 0, h);
            grad.addColorStop(0, this.rgbaStr(atm.sky[0]));
            grad.addColorStop(0.48, this.rgbaStr(atm.sky[1]));
            grad.addColorStop(0.82, this.rgbaStr(atm.sky[2]));
            grad.addColorStop(1, this.rgbaStr(atm.sky[3]));
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, w, h);
        }

        // Living atmosphere transition: sweeping dawn/dusk horizon glow & radiating light wash
        if (this.shimmerProgress > 0.005) {
            const p = this.shimmerProgress;
            const envelope = Math.sin(p * Math.PI); // peaks smoothly at midpoint of shift

            // Wide luminous horizon band pouring light across the ridge
            const horizonY = h * (0.78 - (1 - p) * 0.14);
            const bandGrad = ctx.createLinearGradient(0, horizonY - h * 0.42, 0, h);
            bandGrad.addColorStop(0, this.rgbaStr(atm.shimmerColor, 0));
            bandGrad.addColorStop(0.55, this.rgbaStr(atm.shimmerColor, envelope * 0.30));
            bandGrad.addColorStop(1, this.rgbaStr(atm.shimmerColor, envelope * 0.08));
            ctx.fillStyle = bandGrad;
            ctx.fillRect(0, 0, w, h);

            // Sweeping diagonal light veil from left to right across the meadow
            const veilX = w * (1.2 - p * 1.4);
            const veilGrad = ctx.createRadialGradient(veilX, h * 0.38, 20, veilX, h * 0.38, Math.max(w, h) * 0.65);
            veilGrad.addColorStop(0, this.rgbaStr(atm.shimmerColor, envelope * 0.24));
            veilGrad.addColorStop(1, this.rgbaStr(atm.shimmerColor, 0));
            ctx.fillStyle = veilGrad;
            ctx.fillRect(0, 0, w, h);
        }

        // Dynamic crepuscular light shafts (sunbeams / moonbeams) sweeping softly across the sky
        const beamSource = atm.sunOpacity > atm.moonOpacity
            ? { x: w * atm.sunX, y: h * atm.sunY, strength: atm.sunOpacity, color: atm.sunHaloInner }
            : { x: w * 0.80, y: h * atm.moonY, strength: atm.moonOpacity * 0.55, color: atm.moonHalo };

        if (beamSource.strength > 0.04) {
            ctx.save();
            ctx.translate(beamSource.x, beamSource.y);
            const rayBoost = 1 + Math.sin(this.shimmerProgress * Math.PI) * 1.4;
            const rayCount = 7;
            const maxLen = Math.max(w, h) * 1.15;
            for (let i = 0; i < rayCount; i++) {
                const angle = 0.45 + i * 0.36 + Math.sin(this.time * 0.006 + i * 1.1) * 0.08;
                const spread = 0.095 + Math.sin(this.time * 0.009 + i) * 0.025;
                const alpha = (0.045 + 0.025 * Math.sin(this.time * 0.012 + i * 1.7)) * beamSource.strength * rayBoost;
                const rayGrad = ctx.createLinearGradient(0, 0, Math.cos(angle) * maxLen, Math.sin(angle) * maxLen);
                rayGrad.addColorStop(0, this.rgbaStr(beamSource.color, Math.min(0.24, alpha)));
                rayGrad.addColorStop(0.6, this.rgbaStr(beamSource.color, Math.min(0.08, alpha * 0.35)));
                rayGrad.addColorStop(1, this.rgbaStr(beamSource.color, 0));
                ctx.fillStyle = rayGrad;
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.lineTo(Math.cos(angle - spread) * maxLen, Math.sin(angle - spread) * maxLen);
                ctx.lineTo(Math.cos(angle + spread) * maxLen, Math.sin(angle + spread) * maxLen);
                ctx.closePath();
                ctx.fill();
            }
            ctx.restore();
        }

        // Twinkling stars waking up / fading per horizontal time-slice!
        ctx.save();
        for (let i = 0; i < this.stars.length; i++) {
            const s = this.stars[i];
            const localStarOpacity = this.themeTransitionProgress < 1
                ? this.getInterpolatedAtmosphere(this.getSliceProgress(s.rx)).starOpacity
                : atm.starOpacity;
            if (localStarOpacity <= 0.01) continue;
            const twinkle = 0.5 + 0.5 * Math.sin(this.time * s.twinkleSpeed + s.phase);
            const alpha = s.alpha * twinkle * localStarOpacity;
            ctx.fillStyle = `rgba(255, 248, 240, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(s.rx * w, s.ry * h, s.size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();

        // Moon with graceful vertical arc & smooth crescent morph
        if (atm.moonOpacity > 0.01) {
            ctx.save();
            const mx = w * 0.80;
            // Gentle arc rise/set as moon fades in/out
            const my = h * atm.moonY;
            const mr = Math.min(w, h) * 0.048;

            ctx.globalAlpha = atm.moonOpacity;
            const halo = ctx.createRadialGradient(mx, my, mr * 0.3, mx, my, mr * 4.6);
            halo.addColorStop(0, this.rgbaStr(atm.moonHalo, 1));
            halo.addColorStop(0.38, this.rgbaStr(atm.moonHalo, 0.36));
            halo.addColorStop(1, this.rgbaStr(atm.moonHalo, 0));
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(mx, my, mr * 4.6, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = this.rgbaStr(atm.moonColor);
            ctx.beginPath();
            ctx.arc(mx, my, mr, 0, Math.PI * 2);
            ctx.fill();

            // Smooth crescent shadow sliding in/out between Twilight and Midnight
            if (atm.moonCrescent > 0.02) {
                const shadowColor = atm.sky[0];
                ctx.fillStyle = this.rgbaStr(shadowColor);
                ctx.beginPath();
                const offset = (1 - atm.moonCrescent) * mr * 1.45;
                ctx.arc(mx + mr * 0.34 + offset, my - mr * 0.14 - offset * 0.4, mr * 0.86, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }

        // Sun with smooth arc across horizon between Sunset & Sunny Meadow
        if (atm.sunOpacity > 0.01) {
            ctx.save();
            const sx = w * atm.sunX;
            const sy = h * atm.sunY;
            const sr = Math.min(w, h) * atm.sunR;

            ctx.globalAlpha = atm.sunOpacity;
            const sunHalo = ctx.createRadialGradient(sx, sy, sr * 0.2, sx, sy, sr * 4.0);
            sunHalo.addColorStop(0, this.rgbaStr(atm.sunHaloInner, 1));
            sunHalo.addColorStop(0.38, this.rgbaStr(atm.sunHaloOuter, 0.42));
            sunHalo.addColorStop(1, this.rgbaStr(atm.sunHaloOuter, 0));
            ctx.fillStyle = sunHalo;
            ctx.beginPath();
            ctx.arc(sx, sy, sr * 4.0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = this.rgbaStr(atm.sunColor);
            ctx.beginPath();
            ctx.arc(sx, sy, sr, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        // Soft drifting clouds with smooth fade & tint shift
        if (atm.cloudOpacity > 0.01) {
            ctx.save();
            for (let i = 0; i < this.clouds.length; i++) {
                const c = this.clouds[i];
                c.rx += c.speed;
                if (c.rx > 1.25) c.rx = -0.25;
                const cx = c.rx * w;
                const cy = c.ry * h;
                const r = 34 * c.scale;
                ctx.fillStyle = this.rgbaStr(atm.cloudColor, atm.cloudOpacity * (0.65 + c.opacity));
                ctx.beginPath();
                ctx.arc(cx, cy, r, 0, Math.PI * 2);
                ctx.arc(cx + r * 0.85, cy - r * 0.22, r * 0.78, 0, Math.PI * 2);
                ctx.arc(cx + r * 1.6, cy + r * 0.05, r * 0.68, 0, Math.PI * 2);
                ctx.arc(cx - r * 0.75, cy + r * 0.08, r * 0.62, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }

        // Occasional shooting star on night themes
        if (this.shootingStar) {
            const ss = this.shootingStar;
            ss.x += ss.vx;
            ss.y += ss.vy;
            ss.life -= 0.025;
            if (ss.life <= 0) {
                this.shootingStar = null;
            } else {
                const tailGrad = ctx.createLinearGradient(ss.x, ss.y, ss.x - ss.vx * 12, ss.y - ss.vy * 12);
                tailGrad.addColorStop(0, `rgba(255, 255, 255, ${(ss.life * Math.max(0.2, atm.starOpacity)).toFixed(3)})`);
                tailGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
                ctx.strokeStyle = tailGrad;
                ctx.lineWidth = 1.8;
                ctx.beginPath();
                ctx.moveTo(ss.x, ss.y);
                ctx.lineTo(ss.x - ss.vx * 12, ss.y - ss.vy * 12);
                ctx.stroke();
            }
        }

        // Back hill (smoothly morphing color)
        ctx.fillStyle = this.rgbaStr(atm.hills[0]);
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(0, h * 0.82);
        ctx.quadraticCurveTo(w * 0.25, h * 0.74, w * 0.52, h * 0.81);
        ctx.quadraticCurveTo(w * 0.78, h * 0.87, w, h * 0.78);
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();

        // Front hill (smoothly morphing color)
        ctx.fillStyle = this.rgbaStr(atm.hills[1]);
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(0, h * 0.89);
        ctx.quadraticCurveTo(w * 0.30, h * 0.84, w * 0.58, h * 0.90);
        ctx.quadraticCurveTo(w * 0.82, h * 0.95, w, h * 0.87);
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();
    }

    drawForegroundGrass(atm) {
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;
        const c1 = this.rgbaStr(atm.grass[0]);
        const c2 = this.rgbaStr(atm.grass[1]);

        ctx.save();
        ctx.lineCap = 'round';
        for (let i = 0; i < this.grassBlades.length; i++) {
            const b = this.grassBlades[i];
            const bx = b.rx * w;
            const sway = Math.sin(this.time * 0.02 + b.phase) * (5 + this.windStrength * 7);
            if (this.themeTransitionProgress < 1) {
                const bAtm = this.getInterpolatedAtmosphere(this.getSliceProgress(b.rx));
                ctx.strokeStyle = b.tint > 0.5 ? this.rgbaStr(bAtm.grass[0]) : this.rgbaStr(bAtm.grass[1]);
            } else {
                ctx.strokeStyle = b.tint > 0.5 ? c1 : c2;
            }
            ctx.lineWidth = b.width;
            ctx.beginPath();
            ctx.moveTo(bx, h + 4);
            ctx.quadraticCurveTo(bx + b.curve * 0.5 + sway * 0.4, h - b.height * 0.55, bx + b.curve + sway, h - b.height);
            ctx.stroke();
        }
        ctx.restore();
    }

    drawAmbientLightWash(atm) {
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;
        const env = Math.sin(this.shimmerProgress * Math.PI);

        // Subtle atmospheric color wash so flowers visibly catch the shifting light
        const originX = atm.sunOpacity > atm.moonOpacity ? w * atm.sunX : w * 0.80;
        const originY = atm.sunOpacity > atm.moonOpacity ? h * atm.sunY : h * atm.moonY;
        const wash = ctx.createRadialGradient(originX, originY, 30, originX, originY, Math.max(w, h) * 0.95);
        const baseTint = atm.sunOpacity > atm.moonOpacity ? atm.sunHaloOuter : atm.moonHalo;
        wash.addColorStop(0, this.rgbaStr(baseTint, 0.14 + env * 0.18));
        wash.addColorStop(0.55, this.rgbaStr(atm.shimmerColor, 0.03 + env * 0.09));
        wash.addColorStop(1, this.rgbaStr(atm.shimmerColor, 0));

        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = wash;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
    }

    startLoop() {
        const loop = (timestamp) => {
            this.time += 1;

            // Advance smooth atmosphere transition
            if (this.themeTransitionProgress < 1) {
                const elapsed = timestamp - this.themeTransitionStart;
                this.themeTransitionProgress = Math.min(1, Math.max(0, elapsed / this.themeTransitionDuration));
            }
            if (this.shimmerProgress > 0) {
                this.shimmerProgress = Math.max(0, this.shimmerProgress - 0.0065);
            }
            if (this.gustProgress > 0) {
                this.gustProgress = Math.max(0, this.gustProgress - 0.008);
            }
            const atm = this.getInterpolatedAtmosphere();

            if (this.autoBloomActive) {
                if (this.lastAutoBloomTime === 0) {
                    this.lastAutoBloomTime = timestamp;
                } else if (timestamp - this.lastAutoBloomTime > this.autoBloomInterval) {
                    this.lastAutoBloomTime = timestamp;
                    // Balanced auto-bloom spreading across the entire screen
                    const rx = this.width * (0.05 + Math.random() * 0.90);
                    const ry = this.height * (0.28 + Math.random() * 0.46);
                    this.plantFlower(rx, ry);
                }
            } else {
                this.lastAutoBloomTime = timestamp;
            }

            // Trigger occasional shooting star on night themes
            if (atm.starOpacity > 0.5 && !this.shootingStar && timestamp > this.nextShootingStarTime) {
                this.nextShootingStarTime = timestamp + 7000 + Math.random() * 8000;
                this.shootingStar = {
                    x: this.width * (0.2 + Math.random() * 0.65),
                    y: this.height * (0.04 + Math.random() * 0.22),
                    vx: 7 + Math.random() * 4,
                    vy: 2.5 + Math.random() * 2,
                    life: 1.0
                };
            }

            // Gentle breathing wind + living gust swell during atmosphere transitions
            const transitionGust = Math.sin(this.gustProgress * Math.PI) * 0.85;
            this.windStrength = (Math.sin(this.time * 0.015) + 1.0) * 0.5 + transitionGust;

            this.drawAtmosphericBackground(atm);

            // Smoothly fade fireflies in/out per horizontal time-slice
            for (let i = 0; i < this.fireflies.length; i++) {
                const f = this.fireflies[i];
                f.update(this.width, this.height);
                const localAlpha = this.themeTransitionProgress < 1
                    ? this.getInterpolatedAtmosphere(this.getSliceProgress(f.x / Math.max(1, this.width))).fireflyOpacity
                    : atm.fireflyOpacity;
                if (localAlpha > 0.01) {
                    this.ctx.save();
                    this.ctx.globalAlpha = localAlpha;
                    f.draw(this.ctx);
                    this.ctx.restore();
                }
            }

            // Update flowers & prune dead ones
            for (let i = this.flowers.length - 1; i >= 0; i--) {
                const flw = this.flowers[i];
                flw.update(
                    this.time,
                    this.windStrength,
                    (f) => {
                        if (window.bloomAudio) {
                            window.bloomAudio.playBloomChime(f.speciesKey.charCodeAt(0), f.speciesKey);
                        }
                    },
                    this.pollenParticles
                );

                if (flw.isDead) {
                    this.flowers.splice(i, 1);
                }
            }

            // Sort by depth (targetY) so foreground flowers naturally overlap background ones
            const sortedFlowers = this.flowers.slice().sort((a, b) => a.targetY - b.targetY);
            for (let i = 0; i < sortedFlowers.length; i++) {
                sortedFlowers[i].draw(this.ctx);
            }

            for (let i = this.pollenParticles.length - 1; i >= 0; i--) {
                const p = this.pollenParticles[i];
                if (!p.update()) {
                    this.pollenParticles.splice(i, 1);
                } else {
                    p.draw(this.ctx);
                }
            }

            for (let i = 0; i < this.driftingPetals.length; i++) {
                const p = this.driftingPetals[i];
                p.update(this.time, this.windStrength);
                p.draw(this.ctx);
            }

            this.drawForegroundGrass(atm);
            this.drawAmbientLightWash(atm);

            requestAnimationFrame(loop);
        };

        requestAnimationFrame(loop);
    }
}

window.GardenEngine = GardenEngine;
