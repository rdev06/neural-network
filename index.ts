// Lets focus on creating one layer with one neuron

import SpikeNeuralNetwork from './snn_old';

// Initially we will start with straight line equation; Defining inputs and their outputs.


// function straightLine(input: number): number{
//     const weight = 2;
//     const bias = 1;
//     return weight*input + bias;
// }



const snn = new SpikeNeuralNetwork(Array.from({length: 100}, _ => 100));
console.log(snn.layers.length);
