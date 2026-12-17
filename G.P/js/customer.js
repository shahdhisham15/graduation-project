const requestSearch = document.getElementById("requestSearch");
const requestStatus = document.getElementById("requestStatus");

const requestRows = document.querySelectorAll(".request-info");

function filterRequests() {

    const searchValue = requestSearch.value.toLowerCase().trim();
    const statusValue = requestStatus.value.toLowerCase();

    requestRows.forEach(row => {

        // Get all row data
        const rowText = row.textContent.toLowerCase();

        // Search in all columns
        const matchesSearch = rowText.includes(searchValue);

        // Get status from fourth column
        const status = row.cells[3].textContent
            .trim()
            .toLowerCase();

        // Filter by status
        const matchesStatus =
            statusValue === "all" || status === statusValue;

        // Show or hide row
        if (matchesSearch && matchesStatus) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });
}

// Search event
requestSearch.addEventListener("input", filterRequests);

// Status filter event
requestStatus.addEventListener("change", filterRequests);

