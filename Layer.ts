// this is to create a Layer

export default class Layer {
  inputs: number[];
  outputs: number[];
  biases: number[];
  weights: number[][];
  constructor(inputCount: number, outputCount: number) {
    this.inputs = new Array(inputCount);
    this.outputs = new Array(outputCount);
    this.biases = new Array(outputCount); // for each output a bias value should be their
    this.weights = []; // here we know that for each input their will be [number of output] weight will be their.
    for (let i = 0; i < inputCount; i++) {
      this.weights.push(new Array(outputCount));
    }
  }

  static feedForward(layer: Layer, givenInputs: number[]) {
    // We cant do => layer.inputs = givenInputs; because this will change the definition of Layer
    for (let i = 0; i < givenInputs.length; i++) {
      layer.inputs[i] = givenInputs[i];
    }

    for (let i = 0; i < layer.outputs.length; i++) {
        layer.outputs[i] = 0;
        let sum = 0;
        for (let j = 0; j < layer.inputs.length; j++) {
            sum += layer.inputs[j]*layer.weights[j][i]
        }
        if(sum > layer.biases[i]){
            layer.outputs[i] = 1
        }
    }

    return layer.outputs;
  }
}


