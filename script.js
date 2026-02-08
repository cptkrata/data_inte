

const allEmployees = [];
let nextId = 1;


function logSuccess(emp) {
    console.log("✔️ Processed:", emp.fullName);
}

function logError(msg, data) {
    console.error("❌", msg, data);
}


function processCompanyA(data) {
    for (let i = 0; i < data.length; i++) {
        const e = data[i];

        if (!e.name || e.fix == null) {
            logError("Invalid employee A", e);
            continue;
        }

        const employee = {
            id: nextId++,
            fullName: e.name,
            totalSalary: e.fix + (e.bonus || 0),
            company: "Firma A",
            isActive: e.status === "ACTIVE"
        };

        allEmployees.push(employee);
        logSuccess(employee);
    }
}

// ===== COMPANY B =====
function parseSalaryCZK(str) {
    let num = "";
    for (let i = 0; i < str.length; i++) {
        const c = str[i];
        if (c >= "0" && c <= "9") num += c;
    }
    return Number(num);
}

function processCompanyB(data) {
    for (let i = 0; i < data.length; i++) {
        const e = data[i];

        if (!e.fullname || !e.salary) {
            logError("Invalid employee B", e);
            continue;
        }

        const employee = {
            id: nextId++,
            fullName: e.fullname,
            totalSalary: parseSalaryCZK(e.salary),
            company: "Firma B",
            isActive: e.contract === "HPP"
        };

        allEmployees.push(employee);
        logSuccess(employee);
    }
}

// ===== COMPANY C =====
function processCompanyC(data) {
    for (let i = 0; i < data.length; i++) {
        const e = data[i];

        if (!e.profile || !e.profile.personal || !e.profile.personal.name || !e.salary) {
            logError("Invalid employee C", e);
            continue;
        }

        const rate = exchangeRates[e.currency];
        if (!rate) {
            logError("Missing exchange rate", e);
            continue;
        }

        const employee = {
            id: nextId++,
            fullName: e.profile.personal.name,
            totalSalary: e.salary * rate,
            company: "Firma C",
            isActive: e.active === true
        };

        allEmployees.push(employee);
        logSuccess(employee);
    }
}

// ===== RUN =====
processCompanyA(companyA);
processCompanyB(companyB);
processCompanyC(companyC);

// ===== TESTS =====
console.log("--- TEST RUN ---");
if (allEmployees.length === 7) {
    console.log("✅ Count OK");
} else {
    console.error("❌ Count FAIL", allEmployees.length);
}

console.log(allEmployees);
