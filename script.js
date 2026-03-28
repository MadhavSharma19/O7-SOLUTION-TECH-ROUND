
document.addEventListener("DOMContentLoaded", function () {
    const s1 = document.getElementById("s1");
    const numPagesInput = document.querySelector("section.sec2 input[type='text']");
    const ptype = document.getElementById("ptype");
    const urgentCheckBox = document.querySelector("section.sec2 input[type='checkbox']");

    const statCostP = document.querySelector(".stat_cost");
    const printCostP = document.querySelector(".print_cost");
    const taxP = document.querySelector(".tax");
    const deliveryP = document.querySelector(".DILIVARY");
    const grandTotalDiv = document.querySelector(".grand_total");

    
    const itemPrices = {
        "PEN": 10,
        "NB": 50,
        "STEP": 120,
        "MARK": 30
    };

    function updateCost() {
        
        const selectedItem = s1.value;
        const statCost = itemPrices[selectedItem] || 0;

       
        const numPagesStr = numPagesInput.value.trim();
        const numPages = numPagesStr === "" ? 0 : parseInt(numPagesStr, 10);
        const printType = ptype.value;

        let printCostPerPage = 0;
        if (printType === "black") {
            printCostPerPage = 5;
        } else if (printType === "color") {
            printCostPerPage = 10;
        }





















        

        const basicPrintCost = numPages * printCostPerPage;
        const urgentExtra = urgentCheckBox.checked ? 20 : 0;
        const totalPrintCost = basicPrintCost + urgentExtra;

       
        const delivery = 50;
        const subtotal = statCost + totalPrintCost;
        const tax = 0.10 * subtotal;
        const grandTotal = subtotal + tax + delivery;

       
        statCostP.innerHTML = `<label>Toatal stationary cost: ₹${statCost}</label>`;
        printCostP.innerHTML = `<label>Toatal Printing cost: ₹${totalPrintCost}</label>`;
        taxP.innerHTML = `<label>TAX(10%): ₹${tax.toFixed(2)}</label>`;
        deliveryP.innerHTML = `<label>FIXED DILIVARY CHARGES(50 RUPEES): ₹${delivery}</label>`;
        grandTotalDiv.innerHTML = `<label>THE GRAND TOTAL: ₹${grandTotal.toFixed(2)}</label>`;
    }

    
    s1.addEventListener("change", updateCost);
    numPagesInput.addEventListener("input", updateCost);
    ptype.addEventListener("change", updateCost);
    urgentCheckBox.addEventListener("change", updateCost);

    
    updateCost();
});
