<script>
	import { Play, Pause, AcademicCap, Stop, ArrowPath } from 'svelte-heros-v2';

	import { Timer } from 'easytimer.js';
	import { browser } from '$app/environment';
    import Robot from '$lib/Robot.svelte';

	let phase = $state('work');
	let workLen = $state(1 * 60); // in seconds
	let breakLen = $state(2 * 60); // in seconds

	let time = $state(fmt(phaseSeconds()));
	let running = $state(false);
	let timer;

	function fmt(sec) {
		const m = Math.floor(sec / 60);
		const s = sec % 60;
		return `${m}:${String(s).padStart(2, '0')}`;
	}

	function phaseSeconds() {
		if (phase === 'work') {
			return workLen;
		} else {
			return breakLen;
		}
	}

	function startPhase() {
		if (!timer) return;
		
		timer.stop();
		timer.start({
			countdown: true,
			startValues: { seconds: phaseSeconds() },
			precision: 'seconds'
		});
		running = true;
	}

	function toggle() {
  if (!timer) return;

  if (running) {
    // PAUSE
    timer.pause();
    running = false;
    return;
  }

  // START / RESUME:
  // figure out how many seconds to count down from right now.
  // if the timer currently shows a non-zero time (paused mid-phase),
  // resume from that; otherwise start from the full phase.
  const tv = timer.getTimeValues(); // hours/minutes/seconds of CURRENT display
  const remaining =
    tv.seconds + tv.minutes * 60 + tv.hours * 3600; // remaining in countdown

  const secs = remaining > 0 && remaining <= phaseSeconds()
    ? remaining
    : phaseSeconds();

  // always (re)start as a COUNTDOWN — never bare start()
  timer.stop();
  timer.start({
    countdown: true,
    startValues: { seconds: Math.round(secs) },
    precision: 'seconds'
  });
  running = true;
}

	function reset() {
		if (!timer) return;
		timer.stop();
		running = false;
		time = fmt(phaseSeconds());
	}

	$effect(() => {
		if (!browser) return;

		timer = new Timer();

		function onTick() {
			time = timer.getTimeValues().toString(['minutes', 'seconds']);
		}

		function onDone() {
			running = false;
			if (phase === 'work') {
				phase = 'break';
			} else {
				phase = 'work';
			}
			time = fmt(phaseSeconds());

		}
		

		function onReset() {
			time = fmt(phaseSeconds());
		}

		timer.addEventListener('secondsUpdated', onTick);
		timer.addEventListener('targetAchieved', onDone);
		timer.addEventListener('reset', onReset);

		time = fmt(phaseSeconds());

		return () => {
			timer.removeEventListener('secondsUpdated', onTick);
			timer.removeEventListener('targetAchieved', onDone);
			timer.removeEventListener('reset', onReset);
			timer.stop();
			timer = undefined;
		};
	});


</script>

<div class="flex min-h-screen flex-col items-center justify-center p-4">
	<AcademicCap class="mb-4 h-16 w-16 text-blue-500" variation="solid" />

	<h2 class="mb-1 text-2xl">Study Timer</h2>

	<div class="m-7 flex h-14 items-center justify-center bg-gray-100">
		<div class="relative w-full max-w-md">
			<img src="/Clock.svg" alt="CLock" class="h-full w-48" />
			<div class="absolute inset-0 flex items-center justify-center">
				<h2
					style="font-family:Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif"
					class="ml-4.5 text-4xl"
				>
					{time}
				</h2>
			</div>
		</div>
	</div>

	<div class="flex gap-1">
		<button class=" btn-blue flex items-center gap-1 px-4 py-2" onclick={toggle}>
			{#if !running}
				<span><Play class="h-5 w-5" variation="solid" /></span> Play
			{:else}
				<span><Pause class="h-5 w-5" variation="solid" /></span> Pause
			{/if}
		</button>

		<button class="btn-blue flex items-center gap-2 px-4 py-2" onclick={reset}>
			<span><ArrowPath class="h-5 w-5" variation="solid" /></span>
			Reset
		</button>
	</div>
	<Robot></Robot>
</div>
