'use client';

import type { CSSProperties } from 'react';

type GlowLevel = 'none' | 'soft' | 'bright';
type NeonEdge = 'none' | 'top' | 'bottom' | 'left' | 'right' | 'frame';
type Tone = 'cyan' | 'sky' | 'blue';

interface CubeConfig {
	id: string;
	depth: number;
	lift: number;
	glow: GlowLevel;
	edge: NeonEdge;
	tone: Tone;
	delay: number;
	duration: number;
}

// Deterministic 14x8 layout of 3D extruded blocks (no Math.random so SSR & client always match)
const ROWS = 8;
const COLS = 14;

const CUBE_MAP: Record<string, Partial<CubeConfig>> = {
	// Row 0
	'0-3': { depth: 26, lift: 14, glow: 'soft', edge: 'right', tone: 'cyan' },
	'0-6': { depth: 30, lift: 18, glow: 'bright', edge: 'bottom', tone: 'sky' },
	'0-10': { depth: 34, lift: 16, glow: 'bright', edge: 'bottom', tone: 'blue' },
	'0-12': { depth: 24, lift: 14, glow: 'soft', edge: 'left', tone: 'blue' },

	// Row 1
	'1-2': { depth: 20, lift: 12, glow: 'soft', edge: 'bottom', tone: 'cyan' },
	'1-4': { depth: 32, lift: 18, glow: 'bright', edge: 'right', tone: 'cyan' },
	'1-7': { depth: 28, lift: 16, glow: 'bright', edge: 'top', tone: 'sky' },
	'1-9': { depth: 36, lift: 20, glow: 'bright', edge: 'frame', tone: 'sky' },
	'1-11': { depth: 30, lift: 16, glow: 'bright', edge: 'top', tone: 'blue' },

	// Row 2
	'2-1': { depth: 18, lift: 10, glow: 'soft', edge: 'right', tone: 'cyan' },
	'2-4': { depth: 36, lift: 20, glow: 'bright', edge: 'frame', tone: 'cyan' },
	'2-5': { depth: 24, lift: 14, glow: 'bright', edge: 'bottom', tone: 'cyan' },
	'2-8': { depth: 32, lift: 18, glow: 'bright', edge: 'bottom', tone: 'sky' },
	'2-10': { depth: 28, lift: 16, glow: 'soft', edge: 'right', tone: 'blue' },
	'2-12': { depth: 38, lift: 20, glow: 'bright', edge: 'bottom', tone: 'blue' },

	// Row 3 (center band)
	'3-3': { depth: 28, lift: 16, glow: 'bright', edge: 'left', tone: 'cyan' },
	'3-4': { depth: 32, lift: 18, glow: 'bright', edge: 'bottom', tone: 'cyan' },
	'3-6': { depth: 34, lift: 20, glow: 'bright', edge: 'top', tone: 'sky' },
	'3-7': { depth: 24, lift: 14, glow: 'soft', edge: 'bottom', tone: 'sky' },
	'3-9': { depth: 36, lift: 20, glow: 'bright', edge: 'frame', tone: 'sky' },
	'3-11': { depth: 32, lift: 18, glow: 'bright', edge: 'top', tone: 'blue' },
	'3-13': { depth: 28, lift: 16, glow: 'bright', edge: 'left', tone: 'blue' },

	// Row 4 (center band)
	'4-2': { depth: 22, lift: 14, glow: 'soft', edge: 'top', tone: 'cyan' },
	'4-5': { depth: 34, lift: 18, glow: 'bright', edge: 'top', tone: 'cyan' },
	'4-7': { depth: 38, lift: 22, glow: 'bright', edge: 'frame', tone: 'sky' },
	'4-8': { depth: 26, lift: 14, glow: 'bright', edge: 'bottom', tone: 'sky' },
	'4-10': { depth: 34, lift: 18, glow: 'bright', edge: 'bottom', tone: 'blue' },
	'4-12': { depth: 30, lift: 16, glow: 'soft', edge: 'top', tone: 'blue' },

	// Row 5
	'5-3': { depth: 30, lift: 16, glow: 'bright', edge: 'frame', tone: 'cyan' },
	'5-6': { depth: 26, lift: 14, glow: 'bright', edge: 'bottom', tone: 'sky' },
	'5-9': { depth: 34, lift: 18, glow: 'bright', edge: 'top', tone: 'sky' },
	'5-11': { depth: 36, lift: 20, glow: 'bright', edge: 'bottom', tone: 'blue' },
	'5-13': { depth: 24, lift: 14, glow: 'soft', edge: 'top', tone: 'blue' },

	// Row 6
	'6-4': { depth: 26, lift: 14, glow: 'soft', edge: 'bottom', tone: 'cyan' },
	'6-7': { depth: 32, lift: 18, glow: 'bright', edge: 'right', tone: 'sky' },
	'6-8': { depth: 28, lift: 16, glow: 'bright', edge: 'bottom', tone: 'sky' },
	'6-10': { depth: 34, lift: 18, glow: 'bright', edge: 'frame', tone: 'blue' },
	'6-12': { depth: 32, lift: 18, glow: 'bright', edge: 'top', tone: 'blue' },

	// Row 7
	'7-5': { depth: 22, lift: 12, glow: 'soft', edge: 'top', tone: 'cyan' },
	'7-9': { depth: 30, lift: 16, glow: 'bright', edge: 'top', tone: 'sky' },
	'7-11': { depth: 34, lift: 18, glow: 'bright', edge: 'top', tone: 'blue' },
	'7-13': { depth: 36, lift: 20, glow: 'bright', edge: 'left', tone: 'blue' },
};

const TONE_STYLES: Record<
	Tone,
	{
		brightFace: string;
		softFace: string;
		edgeH: string;
		edgeV: string;
		frame: string;
		sideRightVar: string;
		sideBottomVar: string;
	}
> = {
	cyan: {
		brightFace:
			'bg-gradient-to-br from-cyan-100 via-cyan-200/90 to-sky-300/90 border-cyan-500/80 shadow-[0_6px_24px_rgba(6,182,212,0.32),inset_0_0_16px_rgba(34,211,238,0.28)] dark:from-[#0c2640] dark:via-[#07162a] dark:to-[#040914] dark:border-cyan-300/65 dark:shadow-[0_0_24px_rgba(103,232,249,0.32),inset_0_0_16px_rgba(103,232,249,0.2)]',
		softFace:
			'bg-gradient-to-br from-[#d5ecfa] via-[#bce2f8] to-[#a8d8f5] border-cyan-400/70 shadow-[0_4px_16px_rgba(6,182,212,0.18)] dark:from-[#091c34] dark:via-[#061122] dark:to-[#040812] dark:border-cyan-400/35 dark:shadow-[0_0_14px_rgba(34,211,238,0.16)]',
		edgeH:
			'bg-gradient-to-r from-cyan-400 via-cyan-500 to-sky-500 shadow-[0_0_14px_2px_rgba(6,182,212,0.7)] dark:from-cyan-200 dark:via-cyan-300 dark:to-sky-400 dark:shadow-[0_0_14px_2px_rgba(103,232,249,0.9)]',
		edgeV:
			'bg-gradient-to-b from-cyan-400 via-cyan-500 to-sky-500 shadow-[0_0_14px_2px_rgba(6,182,212,0.7)] dark:from-cyan-200 dark:via-cyan-300 dark:to-sky-400 dark:shadow-[0_0_14px_2px_rgba(103,232,249,0.9)]',
		frame:
			'border-cyan-500/90 shadow-[0_0_18px_rgba(6,182,212,0.6),inset_0_0_12px_rgba(34,211,238,0.3)] dark:border-cyan-300/85 dark:shadow-[0_0_20px_rgba(103,232,249,0.75),inset_0_0_12px_rgba(103,232,249,0.3)]',
		sideRightVar: 'var(--cube-side-r-cyan)',
		sideBottomVar: 'var(--cube-side-b-cyan)',
	},
	sky: {
		brightFace:
			'bg-gradient-to-br from-sky-100 via-sky-200/90 to-blue-300/90 border-sky-500/80 shadow-[0_6px_24px_rgba(14,165,233,0.32),inset_0_0_16px_rgba(56,189,248,0.28)] dark:from-[#0b2342] dark:via-[#07142a] dark:to-[#040914] dark:border-sky-400/65 dark:shadow-[0_0_24px_rgba(56,189,248,0.32),inset_0_0_16px_rgba(56,189,248,0.2)]',
		softFace:
			'bg-gradient-to-br from-[#d4e8fb] via-[#bddbf7] to-[#a7cef4] border-sky-400/70 shadow-[0_4px_16px_rgba(14,165,233,0.18)] dark:from-[#091934] dark:via-[#061022] dark:to-[#040812] dark:border-sky-400/35 dark:shadow-[0_0_14px_rgba(56,189,248,0.16)]',
		edgeH:
			'bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 shadow-[0_0_14px_2px_rgba(14,165,233,0.7)] dark:from-cyan-300 dark:via-sky-400 dark:to-blue-500 dark:shadow-[0_0_14px_2px_rgba(56,189,248,0.9)]',
		edgeV:
			'bg-gradient-to-b from-cyan-400 via-sky-500 to-blue-600 shadow-[0_0_14px_2px_rgba(14,165,233,0.7)] dark:from-cyan-300 dark:via-sky-400 dark:to-blue-500 dark:shadow-[0_0_14px_2px_rgba(56,189,248,0.9)]',
		frame:
			'border-sky-500/90 shadow-[0_0_18px_rgba(14,165,233,0.6),inset_0_0_12px_rgba(56,189,248,0.3)] dark:border-sky-400/85 dark:shadow-[0_0_20px_rgba(56,189,248,0.75),inset_0_0_12px_rgba(56,189,248,0.3)]',
		sideRightVar: 'var(--cube-side-r-sky)',
		sideBottomVar: 'var(--cube-side-b-sky)',
	},
	blue: {
		brightFace:
			'bg-gradient-to-br from-blue-100 via-blue-200/90 to-indigo-300/90 border-blue-500/80 shadow-[0_6px_24px_rgba(59,130,246,0.34),inset_0_0_16px_rgba(59,130,246,0.28)] dark:from-[#0d1f48] dark:via-[#08132c] dark:to-[#040914] dark:border-blue-400/65 dark:shadow-[0_0_24px_rgba(59,130,246,0.36),inset_0_0_16px_rgba(59,130,246,0.22)]',
		softFace:
			'bg-gradient-to-br from-[#d3e2fa] via-[#bcd3f6] to-[#a7c4f2] border-blue-400/70 shadow-[0_4px_16px_rgba(59,130,246,0.18)] dark:from-[#0a1736] dark:via-[#061024] dark:to-[#040812] dark:border-blue-500/35 dark:shadow-[0_0_14px_rgba(59,130,246,0.18)]',
		edgeH:
			'bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 shadow-[0_0_14px_2px_rgba(59,130,246,0.7)] dark:from-sky-400 dark:via-blue-400 dark:to-blue-500 dark:shadow-[0_0_14px_2px_rgba(59,130,246,0.9)]',
		edgeV:
			'bg-gradient-to-b from-sky-500 via-blue-600 to-indigo-600 shadow-[0_0_14px_2px_rgba(59,130,246,0.7)] dark:from-sky-400 dark:via-blue-400 dark:to-blue-500 dark:shadow-[0_0_14px_2px_rgba(59,130,246,0.9)]',
		frame:
			'border-blue-500/90 shadow-[0_0_18px_rgba(59,130,246,0.6),inset_0_0_12px_rgba(59,130,246,0.3)] dark:border-blue-400/85 dark:shadow-[0_0_20px_rgba(59,130,246,0.75),inset_0_0_12px_rgba(59,130,246,0.3)]',
		sideRightVar: 'var(--cube-side-r-blue)',
		sideBottomVar: 'var(--cube-side-b-blue)',
	},
};

const cubes: CubeConfig[] = [];
for (let r = 0; r < ROWS; r++) {
	for (let c = 0; c < COLS; c++) {
		const id = `${r}-${c}`;
		const preset = CUBE_MAP[id];
		const baseDepth = ((r * 7 + c * 5) % 4) * 5 + 4;
		const defaultTone: Tone = c < 5 ? 'cyan' : c < 10 ? 'sky' : 'blue';
		const waveDelay = ((r * 0.45 + c * 0.28) % 4.5);
		const waveDuration = 5.2 + ((r + c) % 4) * 0.8;

		cubes.push({
			id,
			depth: preset?.depth ?? baseDepth,
			lift: preset?.lift ?? (preset ? 16 : 8),
			glow: preset?.glow ?? 'none',
			edge: preset?.edge ?? 'none',
			tone: preset?.tone ?? defaultTone,
			delay: Number(waveDelay.toFixed(2)),
			duration: Number(waveDuration.toFixed(2)),
		});
	}
}

export default function CyberCubeWall() {
	return (
		<div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none">
			{/* 3D Perspective Stage */}
			<div className="absolute inset-0 flex items-center justify-center [perspective:950px]">
				<div
					className="preserve-3d grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1.5 w-[138vw] min-w-[1280px] h-[128vh] min-h-[820px]"
					style={{
						transform: 'rotateY(-18deg) rotateX(10deg) translateX(4%) translateY(-2%)',
					}}
				>
					{cubes.map((cube) => {
						const isBright = cube.glow === 'bright';
						const isSoft = cube.glow === 'soft';
						const tone = TONE_STYLES[cube.tone];
						const maxDepth = cube.depth + cube.lift;

						const cubeStyle = {
							'--z-base': `${cube.depth}px`,
							'--z-peak': `${maxDepth}px`,
							'--float-duration': `${cube.duration}s`,
							animationDelay: `${cube.delay}s`,
						} as CSSProperties;

						return (
							<div key={cube.id} className="preserve-3d cube-float relative w-full h-full" style={cubeStyle}>
								{/* Front Face */}
								<div
									className={`absolute inset-0 rounded-[4px] border transition-colors ${
										isBright
											? `${tone.brightFace} cyber-pulse`
											: isSoft
												? tone.softFace
												: 'bg-gradient-to-br from-[#dce9f7] via-[#cde0f4] to-[#bdd6f0] border-sky-400/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] dark:from-[#0a1224] dark:via-[#060b18] dark:to-[#040710] dark:border-sky-900/45 dark:shadow-[inset_0_1px_0_rgba(56,189,248,0.08)]'
									}`}
									style={isBright ? { animationDelay: `${cube.delay}s` } : undefined}
								>
									{/* Crisp Neon Rim Highlights */}
									{cube.edge === 'top' && <span className={`absolute inset-x-0 top-0 h-[2px] ${tone.edgeH}`} />}
									{cube.edge === 'bottom' && <span className={`absolute inset-x-0 bottom-0 h-[2px] ${tone.edgeH}`} />}
									{cube.edge === 'left' && <span className={`absolute inset-y-0 left-0 w-[2px] ${tone.edgeV}`} />}
									{cube.edge === 'right' && <span className={`absolute inset-y-0 right-0 w-[2px] ${tone.edgeV}`} />}
									{cube.edge === 'frame' && <span className={`absolute inset-0 rounded-[4px] border ${tone.frame}`} />}
								</div>

								{/* 3D Right Extruded Side Face */}
								<div
									className="absolute top-0 bottom-0 right-0 origin-right border-y border-sky-300/35 dark:border-cyan-500/15"
									style={{
										width: `${maxDepth}px`,
										transform: 'rotateY(-90deg)',
										background: isBright ? tone.sideRightVar : 'var(--cube-side-r-default)',
									}}
								/>

								{/* 3D Bottom Extruded Side Face */}
								<div
									className="absolute left-0 right-0 bottom-0 origin-bottom border-x border-sky-300/35 dark:border-cyan-500/15"
									style={{
										height: `${maxDepth}px`,
										transform: 'rotateX(90deg)',
										background: isBright ? tone.sideBottomVar : 'var(--cube-side-b-default)',
									}}
								/>
							</div>
						);
					})}
				</div>
			</div>

			{/* Traveling Cyan -> Sky -> Blue Light Sweep matching the Hero Title Gradient */}
			<div className="absolute inset-y-0 w-[45%] bg-gradient-to-r from-transparent via-sky-400/20 to-transparent blur-3xl cyber-light-sweep dark:hidden" />
			<div className="hidden dark:block absolute inset-y-0 w-[45%] bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent blur-3xl cyber-light-sweep" />

			{/* Light Mode Vignette */}
			<div className="dark:hidden absolute inset-0 bg-[radial-gradient(ellipse_at_68%_45%,rgba(14,165,233,0.22),transparent_55%),radial-gradient(ellipse_at_88%_65%,rgba(59,130,246,0.2),transparent_50%)]" />
			<div className="dark:hidden absolute inset-0 bg-gradient-to-r from-[#e6eef8]/90 via-[#e6eef8]/35 to-[#e6eef8]/50" />
			<div className="dark:hidden absolute inset-0 bg-gradient-to-b from-[#e6eef8]/50 via-transparent to-[#e6eef8]" />

			{/* Dark Mode Vignette */}
			<div className="hidden dark:block absolute inset-0 bg-[radial-gradient(ellipse_at_68%_45%,rgba(56,189,248,0.18),transparent_55%),radial-gradient(ellipse_at_88%_65%,rgba(59,130,246,0.16),transparent_50%)]" />
			<div className="hidden dark:block absolute inset-0 bg-gradient-to-r from-[#050811]/90 via-[#050811]/45 to-[#050811]/65" />
			<div className="hidden dark:block absolute inset-0 bg-gradient-to-b from-[#050811]/60 via-transparent to-[#050811]" />
		</div>
	);
}
