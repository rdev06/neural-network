import { EventEmitter } from 'events';


class SpikeLayer {
    outputSum: number[];
    threshold: number[];
    weights: number[][];
    emiter = new EventEmitter();

    constructor(inputCount: number, outputCount: number){
        this.outputSum = Array.from({length: outputCount}, _ => 0);
        this.threshold = Array(outputCount);
        this.weights = [];
        for (let i = 0; i < inputCount; i++) {
            this.weights.push(new Array(outputCount));
        }
    }

    static feedForward(layer: SpikeLayer, input: EventEmitter){
        input.on('data', ({inputIdx, value}) => {
            for (let j = 0; j < layer.weights[inputIdx].length; j++) {
                layer.outputSum[j] += value * layer.weights[inputIdx][j];
                if(layer.outputSum[j] >= layer.threshold[j]){
                    // here their should be some logic to chnage value of 1 for input value
                    layer.emiter.emit('data', {inputIdx: j, value: 1});
                    layer.outputSum[j] = 0;
                }
            }
        })
        return layer.emiter;
    }
}

export default class SpikeNeuralNetworkOld {
    layers: SpikeLayer[];
    constructor(neuronInLayers: number[]){
        this.layers = [];
        for (let i = 0; i < neuronInLayers.length; i++) {
            this.layers.push(new SpikeLayer(neuronInLayers[i], neuronInLayers[i+1]))
        }
    }

    static feedForward(layers: SpikeLayer[]){
        const inputEv = new EventEmitter();
        const outputEv = layers.reduce((init: EventEmitter, curr: SpikeLayer) => SpikeLayer.feedForward(curr, init), inputEv);
        return {inputEv, outputEv}
    }
}