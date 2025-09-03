<script>
	import RobotSvg from '$lib/RobotV9.svg?component';
	import { animate } from 'animejs';

	let RobotDiv = $state(null);

	let eyeL = $state(null);
	let eyeR = $state(null);

	let mouth = $state(null);

    let browL = $state(null);
    let browR = $state(null);

	let eyes = {
		L: null,
		R: null
	};

    let brows = {
        L: null,
        R: null
    }

	function q(svg, base) {
		return svg?.querySelector('[id$="' + base + '"]');
	}

	let anims = { L: undefined, R: undefined, Both: undefined };

	$effect(() => {
		if (!RobotDiv) return;
		const svg = RobotDiv?.querySelector('svg');
		if (!svg) return;

		eyeL = q(svg, 'EyeL');
		eyeR = q(svg, 'EyeR');
		mouth = q(svg, 'Mouth');
        browL = q(svg, 'BrowL');
        browR = q(svg, 'BrowR');

   

		let arr = [eyeL, eyeR, mouth];
		for (let i = 0; i < arr.length; i++) {
			let el = arr[i];
			if (el) {
				el.style.transformBox = 'fill-box';
				el.style.transformOrigin = '50% 50%';
			}
		}

		eyes.L = eyeL;
		eyes.R = eyeR;
        brows.L = browL;
        brows.R = browR;
	});

	function eyeElements(side) {
		if (side === 'l') return eyeL ? [eyeL] : [];
		if (side === 'r') return eyeR ? [eyeR] : [];

		let out = [];
		if (eyeL) out.push(eyeL);
		if (eyeR) out.push(eyeR);
		return out;
	}

	export function eyeSet(side, y) {
		let elements = eyeElements(side);
		for (let i = 0; i < elements.length; i++) {
			elements[i].style.transform = 'scale(1, ' + y + ')';
		}
	}

	export function eyeBlink(side, opts) {
		let o = opts || {};
		let closeTo = typeof o.closeTo === 'number' ? o.closeTo : 0.08;
		let closeDur = o.closeDur || 80;
		let hold = o.hold || 40;
		let openDur = o.openDur || 120;
		let delay = o.delay || 0;

		let els = eyeElements(side);
		if (!els.length) return;

		animate(els, {
			delay: delay,
			keyframes: [
				{ scaleY: closeTo, duration: closeDur, easing: 'inQuad' },
				{ scaleY: closeTo, duration: hold },
				{ scaleY: 1, duration: openDur, easing: 'outQuad' }
			],
			easing: 'linear'
		});
	}
	export function mouthOpen(opts) {
		let o = opts || {};
		let to = typeof o.to === 'number' ? o.to : 1.3;
		let tox = typeof o.tox === 'number' ? o.tox : 1;
		let duration = o.duration || 120;
		let easing = o.easing || 'outQuad';
		if (!mouth) return;
		animate(mouth, { scaleY: to, scaleX: tox, duration: duration, easing: easing });
	}

	export function mouthClose(opts) {
		let o = opts || {};
		let duration = o.duration || 100;
		let easing = o.easing || 'inQuad';
		if (!mouth) return;
		animate(mouth, { scaleY: 1, duration: duration, easing: easing });
	}


    function browElements(side){
        if (side === 'l') return browL ? [browL] : [];
		if (side === 'r') return browL ? [browL] : [];

        let out = [];
        if (browL) out.push(browL);
        if (browR) out.push(browR);
        return out;

    }


    export function browSet(side,cfg){
        let o = cfg || {};
        let y = (typeof o.y === 'number') ? o.y : 0;
        let rot = (typeof o.rot === 'number') ? o.rot : 0;
        let sy = (typeof o.sy === 'number') ? o.sy : 1;
        let sx = (typeof o.sx === 'number') ? o.sx : 1;

        let els = browElements(side);
        for (let i = 0; i < els.length; i++) {
           els[i].style.transform =
           'translate(0,'+y+'px) rotate('+rot+'deg) scale('+sx+','+sy+')';

        }
    };

	export function browRaise(side,opts){
		let o = opts || {};
		let by = (typeof o.by === 'number') ? o.by : -6;
		let duration = o.duration || 140;
		let easing = o.easing || 'outQuad';
		let els = browElements('side');
		if (!els.length) return;
		animate(els, { translateY: by, duration: duration, easing: easing });
	}

	export function browLower(side,opts){
		let o = opts || {};
		let by = (typeof o.by === 'number') ? o.by : 0;
		let duration = o.duration || 140;
		let easing = o.easing || 'inQuad';
		let els = browElements('side');
		if (!els.length) return;
		animate(els, { translateY: by, duration: duration, easing: easing });
	}

	export function browFurrow(opts){
		let o = opts || {};
		let deg = (typeof o.deg === 'number') ? o.deg : 6;
		let duration = o.duration || 140;

		if (browL){
			animate(browL, { rotate: +deg, duration: duration, easing: 'inOutQuad' });
		}

		if (browR){
			animate(browR, { rotate: -deg, duration: duration, easing: 'inOutQuad' });
		}
	}


	export function browRelax(opts){
		let o = opts || {};
		let duration = o.duration || 100;
		let els = browElements('both');
		if (!els.length) return;
		animate(els, { translateY: 0, rotate: 0, scaleX: 1, scaleY: 1, duration: duration, easing: 'OutQuad' });

	}


	export function browNod(side,opts){
		let o = opts || {};
		let up = (typeof o.up === 'number') ? o.up : -5;
		let hold = o.hold || 50;
		let go = browElements(side);
		if (!go.length) return;

		animate(go, {
			keyframes: [
				{ translateY: up, duration: 100, easing: 'outQuad' },
				{ translateY: up, duration: hold },
				{ translateY: 0, duration: 140, easing: 'inOutQuad' }
			],
			easing: 'linear'
		});
	}

 $effect(() => {
    var id = setTimeout(function () {
 browRaise('L',{by:-80,duration:300});

    }, 700);
	browLower('both',{by:0,duration:300});
    return () => clearTimeout(id);
  });
</script>

<div bind:this={RobotDiv}>
	<RobotSvg class="h-48 w-48" />
</div>
