import Layer from './Layer';

export default class NeuralNetwork {
    layers: Layer[];
    constructor(neuronInLayers: number[]){
        this.layers = [];
        for (let i = 0; i < neuronInLayers.length; i++) {
            this.layers.push(new Layer(neuronInLayers[i], neuronInLayers[i+1]))
        }
    }

    static feedForward(layers: Layer[], givenInputs: number[]){
        return layers.reduce((outputs: number[], curr: Layer)=>Layer.feedForward(curr, outputs), givenInputs)
    }
}

