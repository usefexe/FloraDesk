import { exportCsv } from "../utils/exportCsv.js"

export function exportCsvEvent(plants){
    const export_btn = document.getElementById('export-csv-btn')
    export_btn.addEventListener('click', () => {
        exportCsv(plants)
    })
}