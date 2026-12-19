// AudioWorklet: forwards mic audio to the wake-word worker in fixed-size frames.
// The AudioContext runs at 16 kHz, so frames are already at the model's rate.
class WakewordCapture extends AudioWorkletProcessor {
  constructor(options) {
    super();
    // Keep the size apart from the array: posting a frame transfers (empties) its buffer, so
    // this.frame.length reads 0 afterwards. Sizing the next frame from it sent endless empty frames.
    this.size = options.processorOptions.frameSamples;
    this.frame = new Float32Array(this.size);
    this.filled = 0;
  }

  process(inputs) {
    const ch = inputs[0] && inputs[0][0];
    if (!ch) return true;
    let i = 0;
    while (i < ch.length) {
      const n = Math.min(ch.length - i, this.frame.length - this.filled);
      this.frame.set(ch.subarray(i, i + n), this.filled);
      this.filled += n;
      i += n;
      if (this.filled === this.frame.length) {
        this.port.postMessage(this.frame, [this.frame.buffer]);
        this.frame = new Float32Array(this.size);
        this.filled = 0;
      }
    }
    return true;
  }
}

registerProcessor("wakeword-capture", WakewordCapture);
