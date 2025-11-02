import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

const devModeControlH2 = SplitText.create('#devModeControl h2', {
    type: 'chars',
});
const devModeControlP = SplitText.create('#devModeControl p', {
    type: 'chars',
});

const tl = gsap.timeline();

tl.from('#info-panel', {
    duration: 0.5,
    x: '-100%',
    autoAlpha: 0,
});

tl.from(devModeControlH2.chars, {
    duration: 0.5,
    y: -20,
    autoAlpha: 0,
    stagger: 0.05,
});

tl.from(
    devModeControlP.chars,
    {
        duration: 0.5,
        y: 20,
        autoAlpha: 0,
        stagger: 0.05,
    },
    0.5,
);

tl.from('.controls svg', {
    duration: 0.5,
    y: 20,
    autoAlpha: 0,
});

tl.pause();

export const startGSAPAnimation = () => {
    console.log('Starting GSAP animation');
    tl.play();
};

export const restartGSAPAnimation = () => {
    tl.restart();
};
