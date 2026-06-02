import { configA_Inputs, configD_Inputs, configA_Outputs, configD_Outputs } from './config.js';
import { renderCustomInputs, renderCustomOutputs } from './ui.js';
import { initTables } from './tables.js';
import { calcularSeccionA } from './logicA.js';
import { calcularSeccionD } from './logicD.js';

document.addEventListener('DOMContentLoaded', () => {
    renderCustomInputs('in-grid-a', configA_Inputs);
    renderCustomOutputs('out-grid-a', configA_Outputs);

    renderCustomInputs('in-grid-d', configD_Inputs, 'D');
    renderCustomOutputs('out-grid-d', configD_Outputs, 'D');

    configD_Inputs.forEach((field, index) => {
        if (field.default !== undefined) {
            document.getElementById(`in-D-${index}`).value = field.default;
        }
    });

    initTables();

    configA_Inputs.forEach((_, index) => {
        const elemento = document.getElementById(`in-A-${index}`);
        elemento.addEventListener('input', () => { calcularSeccionA(); calcularSeccionD(); });
        elemento.addEventListener('change', () => { calcularSeccionA(); calcularSeccionD(); });
    });

    configD_Inputs.forEach((_, index) => {
        const elemento = document.getElementById(`in-D-${index}`);
        elemento.addEventListener('input', calcularSeccionD);
        elemento.addEventListener('change', calcularSeccionD);
    });

    calcularSeccionA();
    calcularSeccionD();
});