async function loadComponent(containerId, filePath) {
    const container = document.getElementById(containerId);

    if (!container) {
        throw new Error(`Component container "${containerId}" was not found.`);
    }

    try {
        const response = await fetch(filePath);

        if (!response.ok) {
            throw new Error(`Could not load ${filePath}: ${response.status}`);
        }

        container.innerHTML = await response.text();
    } catch (error) {
        console.error(`Failed to load page component "${filePath}".`, error);
        container.textContent = "This page component could not be loaded.";
    }
}

loadComponent("sidepanel-container", "sidepanel.html");
loadComponent("sidebar-container", "sidebar.html");
