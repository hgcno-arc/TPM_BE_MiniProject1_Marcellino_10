import {formatDate} from "../utils/helpers.js";

export const renderReports = (reports, list) => {
    list.textContent = "";

    if (reports.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "No reports found.";
        list.appendChild(emptyMessage);
        return;
    }

    reports.forEach(({ id, itemName, type, category, location, date, description, contact }) => {
        const card = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = itemName;

        const reportType = document.createElement("p");
        reportType.textContent = `Type: ${type}`;

        const reportCategory = document.createElement("p");
        reportCategory.textContent = `Category: ${category}`;

        const reportLocation = document.createElement("p");
        reportLocation.textContent = `Location: ${location}`;

        const reportDate = document.createElement("p");
        reportDate.textContent = `Date: ${formatDate(date)}`;

        const reportDescription = document.createElement("p");
        reportDescription.textContent = `Description: ${description}`;

        const reportContact = document.createElement("p");
        reportContact.textContent = `Contact: ${contact}`;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-button";
        editButton.dataset.id = id;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";
        deleteButton.dataset.id = id;

        card.append(
            title,
            reportType,
            reportCategory,
            reportLocation,
            reportDate,
            reportDescription,
            reportContact,
            editButton,
            deleteButton
        );

        list.appendChild(card);
    });
};
