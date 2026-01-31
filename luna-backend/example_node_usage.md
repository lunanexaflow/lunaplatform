# Using the Backend from Luna Nodes

You can call the backend API directly from any Python node in the Luna Platform.
Since the Python code runs in the browser (Pyodide), you can use the `js` module to make HTTP requests or use the built-in `fetch` wrapper if available, but accessing `js.fetch` is the most direct way.

## Example: Saving Data to Backend

Copy this code into a node's Python editor:

```python
import json
from js import fetch

async def transform(data):
    # Prepare the payload
    payload = {
        "workflow_id": "demo-flow",
        "result": data
    }
    
    # Call the backend API (proxied via /api)
    response = await fetch(
        "/api/executions/",
        {
            "method": "POST",
            "headers": {"Content-Type": "application/json"},
            "body": json.dumps(payload)
        }
    )
    
    if not response.ok:
        return {"error": f"Failed to save: {response.status}"}
        
    result_json = await response.json()
    # Convert JS object to Python dict if needed, but Pyodide handles JSON methods well
    # Usually response.json() returns a JsProxy, effectively dict-like
    
    return {"backend_response": result_json, "original_data": data}
```

## Setup
1. Run the backend: `./luna-backend/start_backend.sh`
2. Run the frontend: `npm run dev` in `luna-ui`
3. The requests to `/api/...` will be proxied to `http://localhost:8000/...`
