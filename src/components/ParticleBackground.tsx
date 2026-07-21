import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine } from "@tsparticles/engine";

export const ParticleBackground = () => {
    const particlesInit = useCallback(async (engine: Engine) => {
        await loadSlim(engine);
    }, []);

    return (
        <Particles
            id="tsparticles"
            // @ts-ignore
            init={particlesInit}
            options={{
                background: {
                    color: {
                        value: "transparent",
                    },
                },
                fpsLimit: 120,
                interactivity: {
                    events: {
                        onHover: {
                            enable: true,
                            mode: "grab",
                        },
                    },
                    modes: {
                        grab: {
                            distance: 200,
                            links: {
                                opacity: 0.8,
                                color: "#60a5fa"
                            },
                        },
                    },
                },
                particles: {
                    color: {
                        value: ["#3b82f6", "#8b5cf6", "#ffffff"],
                    },
                    links: {
                        color: "#475569",
                        distance: 150,
                        enable: true,
                        opacity: 0.4,
                        width: 1.5,
                        triangles: {
                            enable: true,
                            opacity: 0.05
                        }
                    },
                    move: {
                        direction: "none",
                        enable: true,
                        outModes: {
                            default: "bounce",
                        },
                        random: true,
                        speed: 1.5,
                        straight: false,
                    },
                    number: {
                        density: {
                            enable: true,
                            width: 800,
                            height: 800
                        },
                        value: 120, // High density
                    },
                    opacity: {
                        value: { min: 0.1, max: 0.7 },
                        animation: {
                            enable: true,
                            speed: 1,
                            sync: false
                        }
                    },
                    shape: {
                        type: "circle",
                    },
                    size: {
                        value: { min: 1, max: 4 },
                        animation: {
                            enable: true,
                            speed: 2,
                            sync: false
                        }
                    },
                },
                detectRetina: true,
            }}
            style={{
                position: "absolute",
                zIndex: 1,
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "auto" // allow hover
            }}
        />
    );
};
