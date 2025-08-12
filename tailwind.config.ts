
import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				// Futuristic Cyber Theme Colors
				cyber: {
					primary: '#a855f7',
					secondary: '#06b6d4',
					accent: '#ec4899',
					dark: '#0f051a',
					light: '#1a0b3d',
					glow: '#bb86fc'
				},
				neon: {
					pink: '#ff10f0',
					blue: '#00d4ff',
					green: '#39ff14',
					purple: '#bf00ff',
					orange: '#ff6600',
					yellow: '#ffff00'
				},
				aurora: {
					pink: '#E879F9',
					orange: '#FB923C',
					gold: '#FCD34D',
					lime: '#84CC16',
					cyan: '#22D3EE',
					blue: '#3B82F6',
					purple: '#8B5CF6',
					magenta: '#EC4899'
				},
				matrix: {
					green: '#00ff41',
					dark: '#001100'
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				},
				'cyber-pulse': {
					'0%, 100%': {
						opacity: '0.6',
						transform: 'scaleY(0.3)',
						filter: 'drop-shadow(0 0 5px rgba(168, 85, 247, 0.4))'
					},
					'50%': {
						opacity: '1',
						transform: 'scaleY(1.2)',
						filter: 'drop-shadow(0 0 15px rgba(168, 85, 247, 0.8))'
					}
				},
				'aurora-shift': {
					'0%, 100%': {
						'background-position': '0% 50%'
					},
					'50%': {
						'background-position': '100% 50%'
					}
				},
				'cyber-glow': {
					'0%, 100%': {
						'box-shadow': '0 0 20px rgba(168, 85, 247, 0.3)'
					},
					'50%': {
						'box-shadow': '0 0 40px rgba(168, 85, 247, 0.6), 0 0 60px rgba(6, 182, 212, 0.3)'
					}
				},
				'floating': {
					'0%, 100%': { 
						transform: 'translateY(0px)'
					},
					'50%': { 
						transform: 'translateY(-10px)'
					}
				},
				'matrix-rain': {
					'0%': {
						transform: 'translateY(-100%)',
						opacity: '0'
					},
					'10%': {
						opacity: '1'
					},
					'90%': {
						opacity: '1'
					},
					'100%': {
						transform: 'translateY(100vh)',
						opacity: '0'
					}
				},
				'neon-flicker': {
					'0%, 100%': {
						opacity: '1',
						filter: 'brightness(1)'
					},
					'50%': {
						opacity: '0.8',
						filter: 'brightness(1.2)'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'cyber-pulse': 'cyber-pulse 2s ease-in-out infinite',
				'aurora-shift': 'aurora-shift 8s ease-in-out infinite',
				'cyber-glow': 'cyber-glow 2s ease-in-out infinite',
				'floating': 'floating 3s ease-in-out infinite',
				'matrix-rain': 'matrix-rain 3s linear infinite',
				'neon-flicker': 'neon-flicker 1.5s ease-in-out infinite'
			},
			backgroundImage: {
				'cyber-gradient': 'linear-gradient(135deg, #a855f7 0%, #06b6d4 50%, #ec4899 100%)',
				'neon-gradient': 'linear-gradient(45deg, #ff10f0, #00d4ff, #39ff14)',
				'aurora-gradient': 'linear-gradient(135deg, #E879F9, #22D3EE, #84CC16)',
				'matrix-gradient': 'linear-gradient(180deg, #001100 0%, #003300 100%)'
			},
			boxShadow: {
				'cyber': '0 0 20px rgba(168, 85, 247, 0.5), 0 0 40px rgba(6, 182, 212, 0.3)',
				'neon': '0 0 30px rgba(255, 16, 240, 0.6), 0 0 60px rgba(0, 212, 255, 0.4)',
				'aurora': '0 8px 32px rgba(168, 85, 247, 0.3), 0 0 80px rgba(34, 211, 238, 0.2)'
			},
			fontFamily: {
				'cyber': ['Orbitron', 'monospace'],
				'matrix': ['Courier New', 'monospace']
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
