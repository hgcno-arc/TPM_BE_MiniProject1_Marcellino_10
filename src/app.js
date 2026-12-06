import {addReport, getReports, editReport, deleteReport} from "./data/state.js";
import {renderReports} from "./ui/render.js";
import {simulateLoading} from "./utils/asyncSim.js";

const form = document.querySelector("#form");

const id = document.querySelector("#id");
const name = document.querySelector("#name");
const category = document.querySelector("#category");
const location = document.querySelector("#location");
const date = document.querySelector("#date");
const description = document.querySelector("#description");
const contact = document.querySelector("#contact");

const search = document.querySelector("#search");
const message = document.querySelector("#message");
const list = document.querySelector("#list");
const submit = document.querySelector("#submit");

const displayReports = () => {
    const keyword = search.value.toLowerCase();
    const filteredReports = getReports().filter(report =>
        report.itemName.toLowerCase().includes(keyword) ||
        report.category.toLowerCase().includes(keyword) ||
        report.location.toLowerCase().includes(keyword)
    );
    renderReports(filteredReports, list);
};

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const itemName = name.value.trim();
    const itemCategory = category.value;
    const itemLocation = location.value.trim();
    const itemDate = date.value;
    const itemDescription = description.value.trim();
    const itemContact = contact.value.trim();
    const radio = document.querySelector('input[name="reportType"]:checked');

    if (!itemName || !itemLocation || !itemDescription || !itemContact) {
        message.textContent = "Please fill in all fields!";
        return;
    }

    if (!radio) {
        message.textContent = "Please select Lost or Found!";
        return;
    }

    if (!itemCategory) {
        message.textContent = "Please select a category!";
        return;
    }

    if (!itemDate) {
        message.textContent = "Please select a date!";
        return;
    }

    if (new Date(itemDate) > new Date()) {
        message.textContent = "Date cannot be in the future!";
        return;
    }

    if (!itemContact.includes("@") && isNaN(itemContact)) {
        message.textContent = "Enter a valid email or phone number!";
        return;
    }

    const reportData = {
        itemName,
        type: radio.value,
        category: itemCategory,
        location: itemLocation,
        date: itemDate,
        description: itemDescription,
        contact: itemContact
    };

    if (id.value) {
        editReport(Number(id.value), reportData);
        message.textContent = "Report updated successfully!";
    } else {
        addReport(reportData);
        message.textContent = "Report submitted successfully!";
    }

    form.reset();
    id.value = "";
    submit.textContent = "Submit Report";

    displayReports();
});

list.addEventListener("click", (e) => {
    const reportId = Number(e.target.dataset.id);

    if (e.target.classList.contains("edit-button")) {
        const report = getReports().find(report => report.id === reportId);

        if (!report) return;

        id.value = report.id;
        name.value = report.itemName;
        category.value = report.category;
        location.value = report.location;
        date.value = report.date;
        description.value = report.description;
        contact.value = report.contact;

        document.querySelector(
            `input[name="reportType"][value="${report.type}"]`
        ).checked = true;

        submit.textContent = "Update Report";
        message.textContent = "Editing report...";
    }

    if (e.target.classList.contains("delete-button")) {
        const confirmDelete = confirm("Are you sure you want to delete this report?");

        if (confirmDelete) {
            deleteReport(reportId);
            if (Number(id.value) === reportId) {
                form.reset();
                id.value = "";
                submit.textContent = "Submit Report";
            }
            displayReports();
            message.textContent = "Report deleted successfully!";
        }
    }
});

search.addEventListener("input", () => {
    displayReports();
});

const loadReports = async () => {
    try {
        await simulateLoading();
    } catch (error) {
        message.textContent = error;
    }
};

displayReports();
loadReports();
