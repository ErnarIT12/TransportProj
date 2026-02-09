async function fetchJson(url, options) {
    const res = await fetch(url, options);
    if (!res.ok) {
        const body = await res.text();
        throw new Error(body || res.statusText);
    }
    if (res.status === 204) return null;
    return res.json();
}

async function loadRoutes() {
    const routes = await fetchJson("/api/routes");
    const list = document.getElementById("route-list");
    list.innerHTML = "";
    routes.forEach(r => {
        const li = document.createElement("li");
        li.textContent = `#${r.id} ${r.name} (${r.startPoint} → ${r.endPoint}, ${r.distanceKm} km)`;
        list.appendChild(li);
    });
}

async function loadBuses() {
    const buses = await fetchJson("/api/buses");
    const list = document.getElementById("bus-list");
    list.innerHTML = "";
    buses.forEach(b => {
        const li = document.createElement("li");
        li.textContent = `#${b.id} ${b.plate} | routeId=${b.routeId} | capacity=${b.capacity}`;
        list.appendChild(li);
    });
}

document.getElementById("route-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target;
    await fetchJson("/api/routes", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            name: form.name.value,
            startPoint: form.startPoint.value,
            endPoint: form.endPoint.value,
            distanceKm: Number(form.distanceKm.value)
        })
    });
    form.reset();
    loadRoutes();
});

document.getElementById("bus-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target;
    await fetchJson("/api/buses", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            plate: form.plate.value,
            routeId: Number(form.routeId.value),
            capacity: Number(form.capacity.value)
        })
    });
    form.reset();
    loadBuses();
});

document.getElementById("search-btn").addEventListener("click", async () => {
    const routeId = Number(document.getElementById("search-route").value);
    const list = document.getElementById("bus-list");
    list.innerHTML = "";
    const buses = await fetchJson(`/api/buses/search?routeId=${routeId}`);
    buses.forEach(b => {
        const li = document.createElement("li");
        li.textContent = `#${b.id} ${b.plate} | routeId=${b.routeId} | capacity=${b.capacity}`;
        list.appendChild(li);
    });
});

document.getElementById("sort-btn").addEventListener("click", async () => {
    const list = document.getElementById("bus-list");
    list.innerHTML = "";
    const buses = await fetchJson("/api/buses/sorted");
    buses.forEach(b => {
        const li = document.createElement("li");
        li.textContent = `#${b.id} ${b.plate} | routeId=${b.routeId} | capacity=${b.capacity}`;
        list.appendChild(li);
    });
});

loadRoutes();
loadBuses();
