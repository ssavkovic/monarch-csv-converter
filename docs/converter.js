let convertedData = null;
let originalFileName = null;

document.getElementById('csvFile').addEventListener('change', function(e) {
    document.getElementById('convertTdBtn').disabled = this.files.length === 0;
    document.getElementById('convertScotiaBtn').disabled = this.files.length === 0;
    document.getElementById('convertCibcBtn').disabled = this.files.length === 0;
    document.getElementById('output').textContent = '';
    document.getElementById('downloadBtn').disabled = true;
    convertedData = null;
});

function parseCSV(text) {
    const lines = text.trim().split('\n');
    const rows = [];
    
    for (let line of lines) {
        if (line.trim() === '') continue;
        
        // Handle quoted CSV fields
        const row = [];
        let current = '';
        let insideQuotes = false;
        
        for (let i = 0; i < line.length; i++) {
            const char = line[i];
            const nextChar = line[i + 1];
            
            if (char === '"') {
                if (insideQuotes && nextChar === '"') {
                    current += '"';
                    i++; // Skip next quote
                } else {
                    insideQuotes = !insideQuotes;
                }
            } else if (char === ',' && !insideQuotes) {
                row.push(current.trim());
                current = '';
            } else {
                current += char;
            }
        }
        row.push(current.trim());
        
        if (row.some(field => field !== '')) {
            rows.push(row);
        }
    }
    
    return rows;
}

function convertTDCheckingCSV() {
    const fileInput = document.getElementById('csvFile');
    const file = fileInput.files[0];
    originalFileName = file.name;
    
    if (!file) {
        alert('Please select a file');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const csv = e.target.result;
            const rows = parseCSV(csv);
            
            if (rows.length === 0) {
                alert('CSV file is empty');
                return;
            }

            // Headers for output
            const headers = ['Date', 'Merchant', 'Category', 'Account', 'Original Statement', 'Notes', 'Amount'];
            convertedData = [headers];

            // Process each row
            for (let row of rows) {
                if (row.length < 4) continue; // Need at least Date, Merchant, Debit, Credit
                
                const date = row[0] || '';
                const merchant = row[1] || '';
                const debit = parseFloat(row[2]) || 0;
                const credit = parseFloat(row[3]) || 0;
                
                // Calculate amount: negate debit, keep credit as is
                const amount = debit !== 0 ? -debit : credit;
                
                const convertedRow = [
                    date,           // Date
                    merchant,       // Merchant
                    '',             // Category (empty)
                    '',             // Account (empty)
                    '',             // Original Statement (empty)
                    '',             // Notes (empty)
                    amount.toString()  // Amount (negated debit or credit)
                ];
                
                convertedData.push(convertedRow);
            }

            // Display preview
            displayPreview(convertedData);
            document.getElementById('downloadBtn').disabled = false;

        } catch (error) {
            alert('Error processing file: ' + error.message);
            console.error(error);
        }
    };
    
    reader.readAsText(file);
}

function convertScotiaVisaCSV() {
    const fileInput = document.getElementById('csvFile');
    const file = fileInput.files[0];
    originalFileName = file.name;
    
    if (!file) {
        alert('Please select a file');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const csv = e.target.result;
            const rows = parseCSV(csv);
            
            if (rows.length === 0) {
                alert('CSV file is empty');
                return;
            }

            // Headers for output
            const headers = ['Date', 'Merchant', 'Category', 'Account', 'Original Statement', 'Notes', 'Amount'];
            convertedData = [headers];

            // Process each row, skipping the header
            // Expected columns: Filter, Date, Description, Sub-description, Status, Type of Transaction, Amount
            for (let i = 1; i < rows.length; i++) {
                let row = rows[i];
                if (row.length < 7) continue; // Need all columns
                
                const date = row[1] || '';           // Date is in column 1
                const merchant = row[2] || '';       // Description is in column 2
                const amount = parseFloat(row[6]) || 0;  // Amount is in column 6
                const negatedAmount = -amount; // Negate amount for credit card
                
                const convertedRow = [
                    date,           // Date
                    merchant,       // Merchant (from Description)
                    '',             // Category (empty)
                    '',             // Account (empty)
                    '',             // Original Statement (empty)
                    '',             // Notes (empty)
                    negatedAmount.toString()  // Amount (negated)
                ];
                
                convertedData.push(convertedRow);
            }

            // Display preview
            displayPreview(convertedData);
            document.getElementById('downloadBtn').disabled = false;

        } catch (error) {
            alert('Error processing file: ' + error.message);
            console.error(error);
        }
    };
    
    reader.readAsText(file);
}

function convertCIBCMastercardCSV() {
    const fileInput = document.getElementById('csvFile');
    const file = fileInput.files[0];
    originalFileName = file.name;
    
    if (!file) {
        alert('Please select a file');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const csv = e.target.result;
            const rows = parseCSV(csv);
            
            if (rows.length === 0) {
                alert('CSV file is empty');
                return;
            }

            // Headers for output
            const headers = ['Date', 'Merchant', 'Category', 'Account', 'Original Statement', 'Notes', 'Amount'];
            convertedData = [headers];

            // Process each row
            // Expected columns: Date, Merchant, Debit, Credit, Card
            for (let row of rows) {
                if (row.length < 4) continue; // Need at least Date, Merchant, Debit, Credit
                
                const date = row[0] || '';
                const merchant = row[1] || '';
                const debit = parseFloat(row[2]) || 0;
                const credit = parseFloat(row[3]) || 0;
                
                // Calculate amount: negate debit, keep credit as is
                const amount = debit !== 0 ? -debit : credit;
                
                const convertedRow = [
                    date,           // Date
                    merchant,       // Merchant
                    '',             // Category (empty)
                    '',             // Account (empty)
                    '',             // Original Statement (empty)
                    '',             // Notes (empty)
                    amount.toString()  // Amount (negated debit or credit)
                ];
                
                convertedData.push(convertedRow);
            }

            // Display preview
            displayPreview(convertedData);
            document.getElementById('downloadBtn').disabled = false;

        } catch (error) {
            alert('Error processing file: ' + error.message);
            console.error(error);
        }
    };
    
    reader.readAsText(file);
}

function displayPreview(data) {
    const output = document.getElementById('output');
    let preview = '';
    
    // Show first 20 rows
    for (let i = 0; i < Math.min(data.length, 21); i++) {
        preview += data[i].map(field => 
            field.includes(',') ? `"${field}"` : field
        ).join(',') + '\n';
    }
    
    if (data.length > 21) {
        preview += `\n... and ${data.length - 21} more rows`;
    }
    
    output.textContent = preview;
}

function downloadCSV() {
    if (!convertedData || convertedData.length === 0) {
        alert('No data to download. Please convert a file first.');
        return;
    }

    // Convert data to CSV string
    let csvString = '';
    for (let row of convertedData) {
        csvString += row.map(field => {
            // Quote fields that contain commas, quotes, or newlines
            if (field.includes(',') || field.includes('"') || field.includes('\n')) {
                return `"${field.replace(/"/g, '""')}"`;
            }
            return field;
        }).join(',') + '\n';
    }

    // Create blob and download
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', originalFileName.replace(/\.[^/.]+$/, "") + '-converted.csv');
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
