// Web Audio synthesizer engine for the vibe preview.
// Extracted from the original monolithic app.js (behaviour unchanged).

// --- 5. Web Audio Synthesizer Engine ---
let audioCtx = null;
let isPreviewPlaying = false;
let synthTimer = null;
let activeSourceNodes = [];

function initAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playVibePreview() {
  initAudioContext();

  if (isPreviewPlaying) {
    stopVibePreview();
    return;
  }

  isPreviewPlaying = true;
  updatePreviewButtonUI(true);

  const masterGain = audioCtx.createGain();
  masterGain.gain.setValueAtTime(0.18, audioCtx.currentTime); // safety volume

  const delayNode = audioCtx.createDelay(1.0);
  const delayFeedback = audioCtx.createGain();
  delayNode.delayTime.value = 0.35;
  delayFeedback.gain.value = 0.35;

  delayNode.connect(delayFeedback);
  delayFeedback.connect(delayNode);

  masterGain.connect(audioCtx.destination);
  masterGain.connect(delayNode);
  delayNode.connect(audioCtx.destination);

  activeSourceNodes.push(masterGain, delayNode, delayFeedback);

  let bpm = 95;
  const selectedTempoTag = Array.from(selectedTags.tempo)[0];
  if (selectedTempoTag) {
    const digits = selectedTempoTag.match(/\d+/);
    if (digits) bpm = parseInt(digits[0], 10);
  } else {
    const defaultBpms = {
      jazz: 85,
      ballad: 70,
      pop: 118,
      rock: 130,
      rnb: 88,
      hiphop: 92,
      electronic: 126,
      acoustic: 80,
      trot: 125,
      kpop: 120,
      classical: 90,
      ambient: 70,
    };
    bpm = defaultBpms[activeGenre] || 95;
  }

  const stepDuration = 60 / bpm;
  let currentStep = 0;

  let chords = [];
  let bassNotes = [];

  switch (activeGenre) {
    case 'jazz':
      chords = [
        [261.63, 329.63, 392.0, 493.88],
        [220.0, 261.63, 329.63, 392.0],
        [293.66, 349.23, 440.0, 523.25],
        [196.0, 246.94, 293.66, 349.23],
      ];
      bassNotes = [65.41, 55.0, 73.42, 49.0];
      break;
    case 'ballad':
      chords = [
        [261.63, 329.63, 392.0, 523.25],
        [246.94, 293.66, 392.0, 587.33],
        [220.0, 261.63, 329.63, 440.0],
        [174.61, 261.63, 349.23, 440.0],
      ];
      bassNotes = [65.41, 61.74, 55.0, 43.65];
      break;
    case 'pop':
      chords = [
        [261.63, 329.63, 392.0],
        [392.0, 493.88, 587.33],
        [220.0, 261.63, 329.63],
        [349.23, 440.0, 523.25],
      ];
      bassNotes = [130.81, 98.0, 110.0, 87.31];
      break;
    case 'rock':
      chords = [
        [130.81, 196.0, 261.63],
        [98.0, 146.83, 196.0],
        [110.0, 164.81, 220.0],
        [87.31, 130.81, 174.61],
      ];
      bassNotes = [65.41, 49.0, 55.0, 43.65];
      break;
    case 'rnb':
      chords = [
        [293.66, 349.23, 440.0, 493.88, 587.33],
        [329.63, 392.0, 493.88, 587.33, 659.25],
        [349.23, 440.0, 523.25, 587.33, 698.46],
        [293.66, 349.23, 440.0, 493.88, 587.33],
      ];
      bassNotes = [73.42, 82.41, 87.31, 73.42];
      break;
    case 'hiphop':
      chords = [
        [233.08, 277.18, 349.23],
        [207.65, 261.63, 311.13],
        [185.0, 220.0, 277.18],
        [220.0, 277.18, 329.63],
      ];
      bassNotes = [58.27, 51.91, 46.25, 43.65];
      break;
    case 'electronic':
      chords = [
        [261.63, 392.0, 523.25, 587.33],
        [293.66, 349.23, 440.0, 587.33],
        [349.23, 440.0, 523.25, 698.46],
        [392.0, 493.88, 587.33, 783.99],
      ];
      bassNotes = [65.41, 73.42, 87.31, 98.0];
      break;
    case 'acoustic':
      chords = [
        [196.0, 246.94, 293.66, 392.0],
        [261.63, 329.63, 392.0, 523.25],
        [293.66, 369.99, 440.0, 587.33],
        [164.81, 246.94, 329.63, 392.0],
      ];
      bassNotes = [98.0, 65.41, 73.42, 82.41];
      break;
    case 'trot':
      chords = [
        [261.63, 329.63, 392.0],
        [293.66, 349.23, 440.0],
        [329.63, 392.0, 493.88],
        [349.23, 440.0, 523.25],
      ];
      bassNotes = [130.81, 146.83, 164.81, 174.61];
      break;
    case 'kpop':
      // Bright C - G - Am - F progression (pop-style rendering)
      chords = [
        [261.63, 329.63, 392.0],
        [392.0, 493.88, 587.33],
        [440.0, 523.25, 659.25],
        [349.23, 440.0, 523.25],
      ];
      bassNotes = [130.81, 196.0, 220.0, 174.61];
      break;
    case 'classical':
      // Emotive Am - F - C - G progression (ballad-style rendering)
      chords = [
        [440.0, 523.25, 659.25],
        [349.23, 440.0, 523.25],
        [261.63, 329.63, 392.0],
        [392.0, 493.88, 587.33],
      ];
      bassNotes = [110.0, 87.31, 130.81, 98.0];
      break;
    case 'ambient':
      // Soft maj7-ish voicings, slow and spacious (ballad-style rendering)
      chords = [
        [329.63, 392.0, 493.88],
        [261.63, 329.63, 392.0],
        [293.66, 349.23, 440.0],
        [349.23, 440.0, 523.25],
      ];
      bassNotes = [82.41, 65.41, 73.42, 87.31];
      break;
  }

  function playStep() {
    const chordIndex = Math.floor(currentStep / 4) % chords.length;
    const innerStep = currentStep % 4;
    const now = audioCtx.currentTime;

    if (innerStep === 0 || innerStep === 2) {
      playBassTone(bassNotes[chordIndex], now, stepDuration * 1.8);
    }

    if (activeGenre === 'jazz') {
      if (innerStep === 0) {
        playChordTone(chords[chordIndex], now, stepDuration * 3.5, 'triangle', 0.05);
      }
    } else if (
      activeGenre === 'ballad' ||
      activeGenre === 'classical' ||
      activeGenre === 'ambient'
    ) {
      const notes = chords[chordIndex];
      const noteToPlay = notes[innerStep % notes.length];
      playChordTone([noteToPlay], now, stepDuration * 0.9, 'sine', 0.12);
    } else if (activeGenre === 'pop' || activeGenre === 'kpop') {
      playChordTone(chords[chordIndex], now, stepDuration * 0.4, 'triangle', 0.07);
    } else if (activeGenre === 'rock') {
      if (innerStep === 0 || innerStep === 2) {
        playRockGuitar(chords[chordIndex], now, stepDuration * 1.5);
      }
    } else if (activeGenre === 'rnb') {
      const notes = chords[chordIndex];
      const noteToPlay = notes[(innerStep * 2) % notes.length];
      playChordTone([noteToPlay], now, stepDuration * 1.2, 'sine', 0.08);
      if (innerStep === 1 || innerStep === 3) {
        playSnapNoise(now);
      }
    } else if (activeGenre === 'hiphop') {
      if (innerStep === 0) {
        playChordTone(chords[chordIndex], now, stepDuration * 2.5, 'sine', 0.06);
      }
      if (innerStep === 1 || innerStep === 3) {
        playSnareNoise(now);
      }
    } else if (activeGenre === 'electronic') {
      const notes = chords[chordIndex];
      const n1 = notes[innerStep % notes.length];
      const n2 = notes[(innerStep + 1) % notes.length];
      playChordTone([n1], now, stepDuration * 0.25, 'square', 0.05, 1200);
      playChordTone([n2], now + stepDuration * 0.5, stepDuration * 0.25, 'square', 0.05, 1200);
    } else if (activeGenre === 'acoustic') {
      const notes = chords[chordIndex];
      notes.forEach((freq, idx) => {
        playGuitarPluck(freq, now + idx * 0.03, stepDuration * 1.2);
      });
    } else if (activeGenre === 'trot') {
      if (innerStep % 2 === 1) {
        playChordTone(chords[chordIndex], now, stepDuration * 0.3, 'sawtooth', 0.05, 800);
      }
      const melodyScales = chords[chordIndex];
      const melNote = melodyScales[Math.floor(Math.random() * melodyScales.length)] * 2;
      playChordTone([melNote], now, stepDuration * 0.25, 'sine', 0.04);
    }

    currentStep++;
    synthTimer = setTimeout(playStep, stepDuration * 1000);
  }

  function playBassTone(freq, time, duration) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.value = freq;
    osc.type = activeGenre === 'hiphop' ? 'sine' : 'triangle';
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.18, time + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(time);
    osc.stop(time + duration);
  }

  function playChordTone(
    freqs,
    time,
    duration,
    oscType = 'sine',
    volume = 0.05,
    filterCutoff = 2000
  ) {
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterCutoff, time);
    filter.connect(masterGain);

    freqs.forEach((freq) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.frequency.value = freq;
      osc.type = oscType;
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(volume / freqs.length, time + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
      osc.connect(gain);
      gain.connect(filter);
      osc.start(time);
      osc.stop(time + duration);
    });
  }

  function playRockGuitar(freqs, time, duration) {
    const waveshaper = audioCtx.createWaveShaper();
    waveshaper.curve = makeDistortionCurve(100);
    waveshaper.connect(masterGain);

    freqs.forEach((freq) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.frequency.value = freq;
      osc.type = 'sawtooth';
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.08 / freqs.length, time + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
      osc.connect(gain);
      gain.connect(waveshaper);
      osc.start(time);
      osc.stop(time + duration);
    });
  }

  function playGuitarPluck(freq, time, duration) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.value = freq;
    osc.type = 'triangle';
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.08, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1000, time);
    filter.frequency.exponentialRampToValueAtTime(200, time + duration);

    osc.connect(gain);
    gain.connect(filter);
    filter.connect(masterGain);
    osc.start(time);
    osc.stop(time + duration);
  }

  function playSnapNoise(time) {
    const bufferSize = audioCtx.sampleRate * 0.05;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1500;
    filter.Q.value = 3.0;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.05, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    noise.start(time);
  }

  function playSnareNoise(time) {
    const bufferSize = audioCtx.sampleRate * 0.15;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1000;
    filter.Q.value = 1.5;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.07, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    noise.start(time);
  }

  function makeDistortionCurve(amount) {
    const k = typeof amount === 'number' ? amount : 50;
    const n_samples = 44100;
    const curve = new Float32Array(n_samples);
    const deg = Math.PI / 180;
    for (let i = 0; i < n_samples; ++i) {
      const x = (i * 2) / n_samples - 1;
      curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
    }
    return curve;
  }

  playStep();
}

function stopVibePreview() {
  if (synthTimer) {
    clearTimeout(synthTimer);
    synthTimer = null;
  }
  activeSourceNodes.forEach((node) => {
    try {
      node.disconnect();
    } catch (e) {}
  });
  activeSourceNodes = [];
  isPreviewPlaying = false;
  updatePreviewButtonUI(false);
}

function updatePreviewButtonUI(isPlaying) {
  const playIcon = btnPreview.querySelector('.play-icon');
  const stopIcon = btnPreview.querySelector('.stop-icon');
  const textSpan = btnPreview.querySelector('span');

  if (isPlaying) {
    playIcon.style.display = 'none';
    stopIcon.style.display = 'inline-block';
    textSpan.innerText = '정지하기';
    btnPreview.classList.add('btn-primary');
    btnPreview.classList.remove('btn-secondary');
    visualizerContainer.style.display = 'flex';
  } else {
    playIcon.style.display = 'inline-block';
    stopIcon.style.display = 'none';
    textSpan.innerText = '분위기 미리듣기';
    btnPreview.classList.remove('btn-primary');
    btnPreview.classList.add('btn-secondary');
    visualizerContainer.style.display = 'none';
  }
}

