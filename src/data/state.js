let reports = [
    {
        id: 1,
        itemName: "Black Wallet",
        type: "Lost",
        category: "Accessories",
        location: "BINUS Anggrek - Lantai 2",
        date: "2026-12-04",
        description: "A black leather wallet containing student ID and cards.",
        contact: "student@gmail.com"
    },
    {
        id: 2,
        itemName: "AirPods Case",
        type: "Found",
        category: "Electronics",
        location: "BINUS Anggrek - Library",
        date: "2026-12-05",
        description: "A white AirPods case found on a library table.",
        contact: "081234567890"
    },
    {
        id: 3,
        itemName: "Blue Water Bottle",
        type: "Lost",
        category: "Other",
        location: "BINUS Anggrek - Classroom",
        date: "2026-12-03",
        description: "A blue water bottle with a sticker on the side.",
        contact: "owner@gmail.com"
    }
];

export const getReports = () => {
    return reports.map(report => ({ ...report }));
};

export const addReport = (report) => {
    reports.push({
        id: Date.now(),
        ...report
    });
};

export const editReport = (id, updatedReport) => {
    const index = reports.findIndex(report => report.id === id);

    if (index !== -1) {
        reports[index] = {
            ...reports[index],
            ...updatedReport
        };
    }
};

export const deleteReport = (id) => {
    reports = reports.filter(report => report.id !== id);
};
