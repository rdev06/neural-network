import { EventEmitter } from 'events';

// Neuron class with Leaky Integrate-and-Fire (LIF) behavior
class Neuron {
    membranePotential: number = 0;
    threshold: number;
    decay: number;
    refractoryTime: number;
    lastSpikeTime: number = -Infinity;
    isRefractory: boolean = false;
    eventEmitter = new EventEmitter();

    constructor(threshold: number, decay: number, refractoryTime: number) {
        this.threshold = threshold;
        this.decay = decay;
        this.refractoryTime = refractoryTime;
    }

    receiveInput(value: number, time: number) {
        // Apply decay (leakage)
        this.membranePotential *= this.decay;

        // Check refractory period
        if (this.isRefractory && time - this.lastSpikeTime < this.refractoryTime) {
            return;
        }

        // Integrate input
        this.membranePotential += value;

        // Check for spike
        if (this.membranePotential >= this.threshold) {
            this.fire(time);
        }
    }

    fire(time: number) {
        this.membranePotential = 0; // Reset potential after firing
        this.lastSpikeTime = time;
        this.isRefractory = true;
        this.eventEmitter.emit('spike', time);
    }
}

// Synapse class with Spike-Timing Dependent Plasticity (STDP)
class Synapse {
    weight: number;
    preNeuron: Neuron;
    postNeuron: Neuron;
    delay: number;
    potentiationWindow: number = 20;  // Potentiation (strengthening) window in ms
    depressionWindow: number = 20;   // Depression (weakening) window in ms
    maxWeight: number = 1;
    minWeight: number = 0.01;
    learningRate: number = 0.01;  // Rate of weight change

    constructor(pre: Neuron, post: Neuron, weight: number, delay: number) {
        this.preNeuron = pre;
        this.postNeuron = post;
        this.weight = weight;
        this.delay = delay;

        this.preNeuron.eventEmitter.on('spike', (time) => {
            setTimeout(() => this.transmitSpike(time), this.delay);
        });
    }

    transmitSpike(time: number) {
        this.postNeuron.receiveInput(this.weight, time);
        this.updateWeight(time);
    }

    // Improved STDP with asymmetric time windows and learning rate
    updateWeight(time: number) {
        let deltaT = time - this.postNeuron.lastSpikeTime;

        if (deltaT < 0) {
            // Pre fires before post -> Potentiation (Strengthen connection)
            // Potentiation happens faster if the spike is closer in time
            this.weight += this.learningRate * Math.exp(deltaT / this.potentiationWindow);
        } else if (deltaT > 0) {
            // Pre fires after post -> Depression (Weaken connection)
            // Depression happens slower if the spike is farther in time
            this.weight -= this.learningRate * Math.exp(-deltaT / this.depressionWindow);
        }

        // Ensure weight stays within the biologically plausible range
        this.weight = Math.max(this.minWeight, Math.min(this.weight, this.maxWeight));
    }
}

// Spiking Neural Network class
class SpikingNeuralNetwork {
    neurons: Neuron[] = [];
    synapses: Synapse[] = [];

    constructor(neuronCount: number, connectivity: number) {
        for (let i = 0; i < neuronCount; i++) {
            this.neurons.push(new Neuron(1.0, 0.95, 5)); // Threshold, decay, refractory time
        }

        // Create sparse random connections
        for (let i = 0; i < neuronCount; i++) {
            for (let j = 0; j < connectivity; j++) {
                let targetIdx = Math.floor(Math.random() * neuronCount);
                if (targetIdx !== i) {
                    this.synapses.push(new Synapse(this.neurons[i], this.neurons[targetIdx], Math.random(), Math.random() * 10));
                }
            }
        }
    }

    stimulateNeuron(index: number, value: number, time: number) {
        this.neurons[index].receiveInput(value, time);
    }
}

// Simulation
const snn = new SpikingNeuralNetwork(100, 10); // 100 neurons, each connected to 10 others

// Simulate spikes for neurons over time
for (let t = 0; t < 100; t++) {
    if (t % 10 === 0) {
        // Randomly stimulate neurons with a value (1.5)
        snn.stimulateNeuron(Math.floor(Math.random() * 100), 1.5, t);
    }
}
