import json
import os
from mcp.server.fastmcp import FastMCP
from db import get_connection, seed_db, get_random_image_by_type, get_available_types, add_image

# Initialize database
conn = get_connection()
seed_db(conn)

# Create MCP server
mcp = FastMCP("random-image", json_response=True)


@mcp.tool()
def get_random_image(type: str) -> str:
    """Get a random image URL by type. Returns image URL, description, and metadata.

    Args:
        type: Image type, e.g. animal, landscape, food, architecture, people
    """
    image = get_random_image_by_type(conn, type.lower())
    if image is None:
        types = get_available_types(conn)
        return json.dumps({
            "error": f'No images found for type "{type}"',
            "available_types": types,
        }, indent=2)
    return json.dumps(image, indent=2)


@mcp.tool()
def list_image_types() -> str:
    """List all available image types in the database."""
    types = get_available_types(conn)
    return json.dumps({"types": types}, indent=2)


@mcp.tool()
def add_new_image(user: str, type: str, url: str, description: str = "") -> str:
    """Add a new image to the database.

    Args:
        user: Username of who added the image
        type: Image type category
        url: Image URL
        description: Image description (optional)
    """
    image_id = add_image(conn, user, type.lower(), url, description or None)
    return json.dumps({
        "success": True,
        "id": image_id,
        "message": f"Image added with id {image_id}",
    }, indent=2)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "3001"))
    mcp.settings.host = "0.0.0.0"
    mcp.settings.port = port
    print(f"MCP Random Image Server (Python) running on http://localhost:{port}")
    print(f"SSE endpoint: http://localhost:{port}/sse")
    mcp.run(transport="sse")
