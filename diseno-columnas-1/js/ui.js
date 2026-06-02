export function renderCustomInputs(containerId, fields, prefix = 'A') {
    let html = '';
    fields.forEach((field, index) => {
        let inputHtml = '';
        if (field.type === 'select') {
            let optionsStr = field.options.map(opt => `<option value='${opt}'>${opt}</option>`).join('');
            inputHtml = `<select id="in-${prefix}-${index}" class="bg-[#131924] border border-[#2d3748] text-slate-200 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 p-2 transition-all shadow-inner h-[38px] cursor-pointer rounded">${optionsStr}</select>`;
        } else {
            inputHtml = `<input id="in-${prefix}-${index}" type="number" class="bg-[#131924] border border-[#2d3748] text-slate-200 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 p-2 transition-all shadow-inner h-[38px] rounded">`;
        }
        html += `
            <div class="flex flex-col">
                <div class="flex justify-between items-end mb-1">
                    <label class="text-[9px] text-slate-400 uppercase tracking-widest font-semibold">${field.label}</label>
                    <span class="text-[8px] text-slate-500 bg-[#131924] border border-[#2d3748] px-1 py-0.5 rounded">${field.unit}</span>
                </div>
                ${inputHtml}
            </div>
        `;
    });
    document.getElementById(containerId).innerHTML = html;
}

export function renderCustomOutputs(containerId, fields, prefix = 'A') {
    let html = `
        <table class="w-full font-sans border-collapse">
            <thead>
                <tr class="bg-[#1e2635] border-b border-[#2d3748]">
                    <th class="text-left text-[10px] text-slate-400 font-bold uppercase tracking-wider px-4 py-2.5">Descripción</th>
                    <th class="text-center text-[10px] text-slate-400 font-bold uppercase tracking-wider px-4 py-2.5">Simb.</th>
                    <th class="text-right text-[10px] text-slate-400 font-bold uppercase tracking-wider px-4 py-2.5">Valor</th>
                </tr>
            </thead>
            <tbody>
    `;
    fields.forEach((field, index) => {
        html += `
                <tr class="border-b border-[#2d3748]/50 hover:bg-white/[0.02] transition-colors">
                    <td class="text-xs font-medium text-slate-300 px-4 py-3">${field.label}</td>
                    <td class="text-center text-xs text-slate-400 px-4 py-3">${field.simbolo || '-'}</td>
                    <td class="text-right px-4 py-3">
                        <div class="flex items-baseline justify-end gap-2">
                            <span id="out-${prefix}-${index}" class="text-sm font-bold text-white">0.00</span>
                            <span class="text-[9px] text-slate-500 font-normal">${field.unit}</span>
                        </div>
                    </td>
                </tr>
        `;
    });
    html += `
            </tbody>
        </table>
    `;
    document.getElementById(containerId).innerHTML = html;
}

export function renderGenericInputs(containerId, prefix, count) {
    let html = '';
    for (let i = 1; i <= count; i++) {
        html += `
            <div class="flex flex-col">
                <div class="flex justify-between items-end mb-1">
                    <label class="text-[9px] text-slate-400 uppercase tracking-widest font-semibold">Dato ${prefix}${i}</label>
                    <span class="text-[8px] text-slate-500 bg-[#131924] border border-[#2d3748] px-1 py-0.5 rounded">-</span>
                </div>
                <input type="text" class="bg-[#131924] border border-[#2d3748] text-slate-200 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 p-2 transition-all shadow-inner h-[38px] rounded">
            </div>
        `;
    }
    document.getElementById(containerId).innerHTML = html;
}

export function renderGenericOutputs(containerId, prefix, count) {
    let html = '';
    for (let i = 1; i <= count; i++) {
        html += `
            <tr class="border-b border-[#2d3748]/50">
                <td class="text-xs text-slate-400 px-4 py-3">Salida ${prefix}${i}</td>
                <td class="text-center text-xs text-slate-400 px-4 py-3">-</td>
                <td class="text-right px-4 py-3">
                    <span class="text-sm font-bold text-white">0.00</span>
                </td>
            </tr>
        `;
    }

    const container = document.getElementById(containerId);
    if (container) {
        const existingTable = container.querySelector('table');
        if (existingTable) {
            existingTable.querySelector('tbody').insertAdjacentHTML('beforeend', html);
        } else {
            container.innerHTML = `
                <table class="w-full font-sans border-collapse">
                    <thead>
                        <tr class="bg-[#1e2635] border-b border-[#2d3748]">
                            <th class="text-left text-[10px] text-slate-400 font-bold uppercase tracking-wider px-4 py-2.5">Descripción</th>
                            <th class="text-center text-[10px] text-slate-400 font-bold uppercase tracking-wider px-4 py-2.5">Simb.</th>
                            <th class="text-right text-[10px] text-slate-400 font-bold uppercase tracking-wider px-4 py-2.5">Valor</th>
                        </tr>
                    </thead>
                    <tbody>${html}</tbody>
                </table>
            `;
        }
    }
}