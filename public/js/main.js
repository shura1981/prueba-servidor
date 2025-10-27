// Función auxiliar para mostrar resultados
function showResult(elementId, data) {
    const element = document.getElementById(elementId);
    element.textContent = JSON.stringify(data, null, 2);
    element.classList.add('show');
}

// Test GET endpoint
async function testGet() {
    try {
        const response = await fetch('/api/test');
        const data = await response.json();
        showResult('result-get', data);
    } catch (error) {
        showResult('result-get', { error: error.message });
    }
}

// Test POST endpoint
async function testPost() {
    try {
        const input = document.getElementById('post-input').value || '{"test": "data"}';
        let jsonData;
        
        try {
            jsonData = JSON.parse(input);
        } catch (e) {
            jsonData = { message: input };
        }

        const response = await fetch('/api/test', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(jsonData)
        });
        const data = await response.json();
        showResult('result-post', data);
    } catch (error) {
        showResult('result-post', { error: error.message });
    }
}

// Test GET user by ID
async function testGetUser() {
    try {
        const userId = document.getElementById('user-id').value || '123';
        const response = await fetch(`/api/users/${userId}`);
        const data = await response.json();
        showResult('result-user', data);
    } catch (error) {
        showResult('result-user', { error: error.message });
    }
}

// Test search with query parameters
async function testSearch() {
    try {
        const query = document.getElementById('search-query').value || 'ejemplo';
        const limit = document.getElementById('search-limit').value || '5';
        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}&limit=${limit}`);
        const data = await response.json();
        showResult('result-search', data);
    } catch (error) {
        showResult('result-search', { error: error.message });
    }
}

// Test PUT endpoint
async function testPut() {
    try {
        const id = document.getElementById('put-id').value || '1';
        const input = document.getElementById('put-data').value || '{"updated": true}';
        let jsonData;
        
        try {
            jsonData = JSON.parse(input);
        } catch (e) {
            jsonData = { message: input };
        }

        const response = await fetch(`/api/test/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(jsonData)
        });
        const data = await response.json();
        showResult('result-put', data);
    } catch (error) {
        showResult('result-put', { error: error.message });
    }
}

// Test DELETE endpoint
async function testDelete() {
    try {
        const id = document.getElementById('delete-id').value || '1';
        const response = await fetch(`/api/test/${id}`, {
            method: 'DELETE'
        });
        const data = await response.json();
        showResult('result-delete', data);
    } catch (error) {
        showResult('result-delete', { error: error.message });
    }
}

// Mostrar versión de Node
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('node-version').textContent = 'v24.9.0 (esperada)';
});
